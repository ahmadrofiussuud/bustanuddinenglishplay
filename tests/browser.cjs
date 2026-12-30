const { chromium } = require(process.env.PLAYWRIGHT_CORE || "playwright-core");
const assert = require("node:assert/strict");
const fixtures = require("./fixtures.cjs");
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROME_PATH,
    headless: true,
  });
  try {
    const p = await b.newPage({
      viewport: { width: 1920, height: 1080 },
      hasTouch: true,
    });
    p.setDefaultTimeout(20000);
    await p.addInitScript(() => {
      window.audioProbe = { started: 0, stopped: 0 };
      const start = AudioBufferSourceNode.prototype.start;
      const stop = AudioBufferSourceNode.prototype.stop;
      AudioBufferSourceNode.prototype.start = function (...args) {
        if (this.loop) window.audioProbe.started++;
        return start.apply(this, args);
      };
      AudioBufferSourceNode.prototype.stop = function (...args) {
        if (this.loop) window.audioProbe.stopped++;
        return stop.apply(this, args);
      };
    });
    p.on("pageerror", (e) => {
      throw e;
    });
    const click = (x) =>
      p
        .getByRole("button", { name: x, exact: x === "Keluar" })
        .first()
        .click();
    const c = await p.context().newCDPSession(p);
    await p.route("**/*", (route) => {
      const path = new URL(route.request().url()).pathname;
      const f =
        path === "/"
          ? ".next/server/app/index.html"
          : path.startsWith("/_next/static/")
            ? ".next/" + path.slice(7)
            : "public" + path;
      return require("fs").existsSync(f)
        ? route.fulfill({ path: f })
        : route.abort();
    });
    await p.goto("http://127.0.0.1:3187");

    const sizes = [
      [1920, 1080],
      [1366, 768],
      [1280, 720],
      [1024, 768],
      [844, 390],
      [390, 844],
    ];
    async function layouts(step) {
      for (const [width, height] of sizes) {
        await p.setViewportSize({ width, height });
        const issues = await p.evaluate(() => {
          let errors = [];
          if (document.documentElement.scrollWidth > innerWidth)
            errors.push("page overflow");
          for (let el of document.querySelectorAll(
            "article,article button,.prompt,.track,header,form,output,.review-sheet,.review-options,.review-explanation,.summary-sheet",
          )) {
            if (
              el.scrollWidth > el.clientWidth + 1 ||
              el.scrollHeight > el.clientHeight + 1
            )
              errors.push([
                el.tagName,
                el.className,
                el.scrollWidth - el.clientWidth,
                el.scrollHeight - el.clientHeight,
              ]);
          }
          if (document.querySelector(".review") && innerWidth >= 1280 && innerHeight >= 720 && document.documentElement.scrollHeight > innerHeight + 2)
            errors.push("IFP review vertical overflow");
          for (let el of document.querySelectorAll("article button")) {
            const r = el.getBoundingClientRect();
            if (r.bottom > innerHeight || r.height < 40)
              errors.push("touch " + r.height);
          }
          return errors;
        });
        if (step === "game") {
          const failures = await p.evaluate((questions) => {
            const panel = document.querySelector("article");
            const box = panel.getBoundingClientRect();
            const fixture = panel.cloneNode(true);
            fixture.style.cssText =
              "position:fixed;left:0;top:0;visibility:hidden;width:" +
              box.width +
              "px;height:" +
              box.height +
              "px";
            panel.parentElement.appendChild(fixture);
            const failures = [];
            for (const q of questions) {
              const prompt = fixture.querySelector(".prompt");
              prompt.innerHTML = q.svg;
              prompt.append(q.question);
              fixture.querySelectorAll("button").forEach((b) => b.remove());
              const output = fixture.querySelector("output");
              output.textContent = "Yang benar: " + q.correctAnswer;
              q.options.forEach((text) => {
                let b = document.createElement("button");
                b.textContent = text;
                output.before(b);
              });
              for (const el of [
                fixture,
                prompt,
                ...fixture.querySelectorAll("button"),
                output,
              ]) {
                if (
                  el.scrollWidth > el.clientWidth + 1 ||
                  el.scrollHeight > el.clientHeight + 1
                )
                  failures.push([
                    q.id,
                    el.tagName,
                    el.scrollWidth - el.clientWidth,
                    el.scrollHeight - el.clientHeight,
                  ]);
              }
            }
            fixture.remove();
            return failures;
          }, fixtures);
          assert.deepEqual(failures, [], "question overflow at width " + width);
        }
        assert.deepEqual(issues, [], step + " " + width + "x" + height);
        if (["home", "games"].includes(step)) {
          const clipped = await p.evaluate(() => {
            const failures = [];
            const samples = [0, .25, .42, .5, .78, .99];
            function sampleRacers(root, boundary, label) {
              const animations = root.getAnimations({ subtree: true }).filter(a => a.effect?.target?.closest('.racer,.vehicle'));
              const states = animations.map(a => ({ a, time: a.currentTime, paused: a.playState === 'paused' }));
              for (const a of animations) a.pause();
              for (const t of samples) {
                for (const a of animations) a.currentTime = Number(a.effect.getTiming().duration) * t;
                for (const racer of root.querySelectorAll('.racer')) {
                  const box = racer.getBoundingClientRect();
                  for (const part of racer.querySelectorAll('path,ellipse,circle,rect,text')) {
                    const r = part.getBoundingClientRect();
                    if (r.left < boundary.left - 1.5 || r.right > boundary.right + 1.5 || r.top < boundary.top - 1.5 || r.bottom > boundary.bottom + 1.5 || r.left < box.left - 1.5 || r.right > box.right + 1.5 || r.top < box.top - 1.5 || r.bottom > box.bottom + 1.5) {
                      failures.push([label, t, part.tagName, Math.round(r.left), Math.round(r.top), Math.round(r.right), Math.round(r.bottom)]);
                      break;
                    }
                  }
                }
              }
              for (const {a,time,paused} of states) { a.currentTime = time; if (!paused) a.play(); }
            }
            sampleRacers(document.body, { left: 0, top: 0, right: innerWidth, bottom: innerHeight }, 'menu');
            return failures.slice(0, 8);
          });
          assert.deepEqual(clipped, [], `racer clipping ${step} ${width}x${height}`);
        }
      }
      await p.setViewportSize({ width: 1366, height: 768 });
    }
    await layouts("home");
    await click("Cara bermain");
    await click("Mengerti");
    await click("Layar penuh");
    await p.waitForFunction(() => !!document.fullscreenElement);
    await click("Keluar layar penuh");
    await p.waitForFunction(() => !document.fullscreenElement);
    await click("Mulai Bermain");
    await p.waitForFunction(() => window.audioProbe.started > 0);
    await layouts("grades");
    await click("Kelas 2");
    await layouts("topics");
    await click("Classroom Objects");
    await layouts("games");
    await click("Balap Perahu");
    await layouts("config");
    await click("Kembali");
    await click("Kembali");
    await click("Kembali");
    await click("Kelas 3");
    await click("Daily Activities");
    await click("Balap Perahu");
    await click("Medium");
    await click("Hard");
    await click("15");
    await click("10");
    await click("5");
    await p.locator("input").first().fill("Super Blue");
    await click("Mulai Lomba");
    await p.waitForSelector("[data-phase=PLAYING]");
    await layouts("game");
    await click("Matikan suara");
    await p.waitForFunction(() => window.audioProbe.stopped > 0);
    const beforeUnmute = await p.evaluate(() => window.audioProbe.started);
    await click("Aktifkan suara");
    await p.waitForFunction(n => window.audioProbe.started > n, beforeUnmute);
    await click("Layar penuh");
    await p.waitForFunction(() => !!document.fullscreenElement);
    await click("Keluar layar penuh");
    await p.waitForFunction(() => !document.fullscreenElement);
    await click("Keluar");
    await click("Ya, keluar");
    await click("Mulai Bermain");
    await click("Kelas 1");
    await click("Numbers and Colors");
    await click("Balap Karung");
    await click("Easy");
    await click("Mulai Lomba");
    await p.waitForSelector("[data-phase=PLAYING]");
    const tap = async (flags) => {
      const points = await p.evaluate(
        ({flags, fixtures}) =>
          Array.from(document.querySelectorAll("article"), (a, id) => {
            const image = a.querySelector("[data-cue]")?.dataset.cue || null;
            const prompt = [...a.querySelector(".prompt").childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join("").trim();
            const options = [...a.querySelectorAll("button")].map(b => b.textContent);
            const q = fixtures.find(q => q.question === prompt && q.image === image && q.options.length === options.length && options.every(o => q.options.includes(o)));
            if (!q) throw Error("No fixture for " + prompt + " " + image);
            const answer = q.correctAnswer;
            const button = [...a.querySelectorAll("button")].find(
              (b) => (b.textContent === answer) === flags[id],
            );
            let r = button.getBoundingClientRect();
            return { id, x: r.x + r.width / 2, y: r.y + r.height / 2 };
          }),
        {flags, fixtures},
      );
      await c.send("Input.dispatchTouchEvent", {
        type: "touchStart",
        touchPoints: points,
      });
      await c.send("Input.dispatchTouchEvent", {
        type: "touchEnd",
        touchPoints: [],
      });
    };
    await tap([false, false]);
    await click("Jeda");
    await p.waitForTimeout(800);
    assert.equal(await p.locator(".incorrect").count(), 2);
    await click("Lanjut");
    await p.waitForSelector("article button:enabled");
    assert.deepEqual(await p.locator("output").allTextContents(), ["", ""]);
    await tap([true, false]);
    await tap([true, true]);
    await p.waitForSelector("article button:enabled");
    assert.deepEqual(await p.locator("article h2 b").allTextContents(), [
      "10%",
      "0%",
    ]);
    await tap([false, true]);
    await p.waitForSelector("article button:enabled");
    for (let i = 2; i <= 10; i++) {
      await tap([true, true]);
      if (i < 10) await p.waitForSelector("article button:enabled");
      assert.deepEqual(
        await p.locator("article h2 b").allTextContents(),
        Array(2).fill(i * 10 + "%"),
      );
    }
    await p.waitForSelector("text=Hasil Seri");
    await layouts("results");
    console.log("results", await p.locator(".choices").innerText());
    await click("Mulai Pembahasan");
    await p.waitForSelector('[data-phase="REVIEW"]');
    await layouts("review");
    await click("Jawaban salah");
    assert.ok(await p.locator(".attempt-wrong").count() > 0);
    await click("Team A");
    assert.ok(await p.locator(".team-0 .attempt").count() > 0);
    await click("Team B");
    assert.ok(await p.locator(".team-1 .attempt").count() > 0);
    await click("Semua soal");
    const first = await p.locator(".review-meta").innerText();
    await click("Selanjutnya");
    assert.notEqual(await p.locator(".review-meta").innerText(), first);
    await click("Sebelumnya");
    assert.equal(await p.locator(".review-meta").innerText(), first);
    await click("Selesai pembahasan");
    assert.deepEqual(await p.locator(".summary-stats strong").allTextContents(), ["24", "20", "4"]);
    await layouts("summary");
    await click("Main Lagi");
    await p.waitForSelector("[data-phase=PLAYING]");
    assert.deepEqual(await p.locator("article h2 b").allTextContents(), [
      "0%",
      "0%",
    ]);
    await click("Keluar");
    await click("Ya, keluar");
    for (const [game, topic, level] of [["Balap Karung", "My Daily Routines and Time", "Hard"], ["Balap Perahu", "Places and Directions", "Easy"]]) {
      await click("Mulai Bermain");
      await click("Kelas 4");
      await click(topic);
      await click(game);
      await click(level);
      await click("Mulai Lomba");
      await p.waitForSelector('[data-phase="PLAYING"]');
      await layouts("grade4");
      for (let i = 0; i < 10; i++) {
        await tap([true, false]);
        if (i < 9) await p.waitForSelector("article button:enabled");
      }
      await p.waitForSelector('[data-phase="RESULT"]');
      if (game === "Balap Karung") {
        await click("Mulai Pembahasan");
        await click("Jawaban salah");
        assert.ok(await p.locator(".team-1 .attempt-wrong").count() > 0);
        await click("Selesai pembahasan");
      } else await click("Lewati pembahasan");
      assert.deepEqual(await p.locator(".summary-stats strong").allTextContents(), ["20", "10", "10"]);
      await click("Kembali ke hasil");
      await click("Beranda");
    }
    console.log("flow complete");
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
