! function() {
  function clamp(v) {
    return Math.max(0, Math.min(1, v))
  }
  var banner = document.getElementById("cookie");

  function consent(s) {
    gtag("consent", "update", {
      analytics_storage: s,
      ad_storage: s,
      ad_user_data: s,
      ad_personalization: s
    });
    try {
      localStorage.setItem("ns_cookie_consent", s)
    } catch (e) {}
    banner.style.display = "none"
  }
  document.querySelectorAll("[data-consent]").forEach(function(b) {
    b.onclick = function() {
      consent(b.dataset.consent)
    }
  }), document.getElementById("cookie-open").onclick = function() {
    banner.style.display = "block"
  };
  var saved = null;
  try {
    saved = localStorage.getItem("ns_cookie_consent")
  } catch (e) {}
  "granted" === saved ? consent("granted") : "denied" !== saved && (banner.style.display = "block");
  var menu = document.getElementById("menu"),
    burger = document.getElementById("burger");
  burger.onclick = function() {
    var o = menu.classList.toggle("open");
    burger.classList.toggle("open", o), burger.setAttribute("aria-expanded", o)
  }, menu.querySelectorAll("a").forEach(function(a) {
    a.addEventListener("click", function() {
      menu.classList.remove("open"), burger.classList.remove("open")
    })
  });
  var words = document.getElementById("words"),
    parts = words.textContent.trim().split(" ");
  words.innerHTML = parts.map(function(w, i) {
    return "<span" + (i >= parts.length - 3 ? ' class="sky"' : "") + ">" + w + "</span> "
  }).join("");
  words.querySelectorAll("span");
  var io = new IntersectionObserver(function(es) {
    es.forEach(function(e) {
      e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))
    })
  }, {
    threshold: .15
  });
  document.querySelectorAll(".rv,.rv-l").forEach(function(el) {
      io.observe(el)
    }),
    function() {
      var st, sc = document.getElementById("ag-scroll"),
        tiles = [].slice.call(sc.querySelectorAll(".ag-tile")),
        dots = document.getElementById("ag-dots"),
        pb = document.getElementById("ag-play"),
        cur = 0,
        playing = !0,
        timer = null,
        inView = !1;

      function mark() {
        [].forEach.call(dots.children, function(d, i) {
          d.classList.toggle("on", i === cur)
        })
      }

      function go(i) {
        cur = (i + tiles.length) % tiles.length;
        var t = tiles[cur];
        sc.scrollTo({
          left: t.offsetLeft - tiles[0].offsetLeft,
          behavior: "smooth"
        }), mark()
      }

      function tick() {
        playing && inView && go(cur + 1)
      }

      function start() {
        clearInterval(timer), timer = setInterval(tick, 4500)
      }

      function stop() {
        playing = !1, pb.classList.add("paused"), pb.setAttribute("aria-label", "Spela")
      }
      tiles.forEach(function(t, i) {
        var d = document.createElement("button");
        d.type = "button", d.setAttribute("aria-label", "Visa exempel " + (i + 1)), d.onclick = function() {
          go(i), stop()
        }, dots.appendChild(d)
      }), pb.onclick = function() {
        playing = !playing, pb.classList.toggle("paused", !playing), pb.setAttribute("aria-label", playing ? "Pausa" : "Spela"), playing && (go(cur + 1), start())
      }, sc.addEventListener("scroll", function() {
        clearTimeout(st), st = setTimeout(function() {
          var x = sc.scrollLeft,
            best = 0,
            bd = 1e9;
          tiles.forEach(function(t, i) {
            var d = Math.abs(t.offsetLeft - tiles[0].offsetLeft - x);
            d < bd && (bd = d, best = i)
          }), cur = best, mark()
        }, 80)
      }, {
        passive: !0
      }), ["pointerdown", "wheel", "touchstart"].forEach(function(ev) {
        sc.addEventListener(ev, function(e) {
          ("wheel" !== ev || Math.abs(e.deltaX) > Math.abs(e.deltaY)) && stop()
        }, {
          passive: !0
        })
      }), "IntersectionObserver" in window ? new IntersectionObserver(function(e) {
        inView = e[0].isIntersecting
      }, {
        threshold: .4
      }).observe(sc) : inView = !0, mark(), start()
    }();
  var nav = document.getElementById("nav"),
    heroC = document.getElementById("hero-content"),
    reveal = document.getElementById("reveal"),
    heroShot = document.querySelector(".hero-shot"),
    astro = document.getElementById("constel");
  ! function() {
    var box = document.getElementById("fs-shot"),
      url = document.getElementById("fs-url");
    if (box) {
      var cards = Array.prototype.slice.call(document.querySelectorAll(".pf-card:not(.pf-next):not([aria-hidden])")),
        urls = ["ekbackencafe.se", "solahar.se", "gronaraden.se", "grenholms.se"],
        imgs = cards.map(function(c, i) {
          var im = document.createElement("img");
          return im.src = c.querySelector("img").src, im.alt = "", 0 === i && (im.className = "on"), box.appendChild(im), im
        });
      if (imgs.length) {
        url.textContent = urls[0];
        var k = 0;
        window.fsShow = function(n) {
          (n = Math.max(0, Math.min(imgs.length - 1, n))) !== k && (imgs[k].classList.remove("on"), imgs[k = n].classList.add("on"), url.textContent = urls[k] || "")
        }
      }
    }
  }();
  var M = {};

  function measure() {
    var sy = scrollY;
    M.revealTop = reveal.getBoundingClientRect().top + sy, M.revealH = reveal.offsetHeight
  }
  var lastVals = {};

  function tick() {
    var y = scrollY,
      h = innerHeight;
    nav.classList.toggle("solid", y > 40), y < h && (heroC.style.setProperty("--ho", 1 - clamp(y / (.7 * h))), heroC.style.setProperty("--hy", -.15 * y + "px"), heroShot && (heroShot.style.setProperty("--sy", -.06 * y + "px"), heroShot.style.setProperty("--sp", -.22 * y + "px")));
    var el, key, name, val, rTop = M.revealTop - y;
    if (rTop < h && rTop > -M.revealH) {
      var rp = clamp(-rTop / (M.revealH - h));
      astro && (el = astro, key = "a", name = "--a", val = clamp((h - rTop) / (.9 * h)).toFixed(3), lastVals[key] !== val && (lastVals[key] = val, el.style.setProperty(name, val))), window.fsShow && fsShow(Math.floor(3.999 * rp))
    }
  }
  var ticking = !1;
  addEventListener("scroll", function() {
      ticking || (ticking = !0, requestAnimationFrame(function() {
        tick(), ticking = !1
      }))
    }, {
      passive: !0
    }), addEventListener("resize", function() {
      measure(), tick()
    }), addEventListener("load", function() {
      measure(), tick()
    }), document.fonts && document.fonts.ready.then(function() {
      measure(), tick()
    }), measure(), tick(), setTimeout(function() {
      measure(), tick()
    }, 1500), document.querySelectorAll("[data-modal]").forEach(function(el) {
      el.addEventListener("click", function(e) {
        e.preventDefault(), document.getElementById("modal-" + el.dataset.modal).classList.add("open")
      })
    }), document.querySelectorAll(".modal").forEach(function(m) {
      m.addEventListener("click", function(e) {
        (e.target === m || e.target.hasAttribute("data-close")) && m.classList.remove("open")
      })
    }), addEventListener("keydown", function(e) {
      "Escape" === e.key && document.querySelectorAll(".modal.open").forEach(function(m) {
        m.classList.remove("open")
      })
    }),
    function() {
      var s = document.getElementById("sticky-cta"),
        hero = document.querySelector(".hero"),
        k = document.getElementById("kontakt"),
        a = !1,
        b = !1,
        c = !1;
      if (s) {
        new IntersectionObserver(function(e) {
          a = !e[0].isIntersecting, u()
        }).observe(hero), new IntersectionObserver(function(e) {
          b = e[0].isIntersecting, u()
        }).observe(k);
        var pf = document.querySelector(".ag-ctrl");
        pf && new IntersectionObserver(function(e) {
          c = e[0].isIntersecting, u()
        }, {
          rootMargin: "0px 0px -10% 0px"
        }).observe(pf);
        var f = document.querySelector("footer");
        new IntersectionObserver(function(e) {
          e[0].isIntersecting && (b = !0, u())
        }).observe(f)
      }

      function u() {
        s.classList.toggle("show", a && !b && !c)
      }
    }();
  var form = document.getElementById("form"),
    btn = document.getElementById("f-btn"),
    err = document.getElementById("f-err");

  function navLogo(cv) {
    var x = cv.getContext("2d"),
      sz = cv.clientWidth || 30,
      dpr = Math.min(3, 1.5 * (window.devicePixelRatio || 1)),
      k = sz / 100;
    cv.width = sz * dpr, cv.height = sz * dpr, x.setTransform(dpr * k, 0, 0, dpr * k, 0, 0);
    var COL = ["#22a06b", "#f97316", "#2563eb"],
      FIN = [
        [15, 67, -20],
        [27, 45, -35],
        [43, 27, -50]
      ],
      ARC = [
        [150, "#22a06b"],
        [270, "#2563eb"],
        [30, "#f97316"]
      ],
      S = 18,
      busy = !1;

    function cl(v) {
      return v < 0 ? 0 : v > 1 ? 1 : v
    }

    function bounce(t) {
      var n = 7.5625,
        d = 2.75;
      return t < 1 / d ? n * t * t : t < 2 / d ? n * (t -= 1.5 / d) * t + .75 : t < 2.5 / d ? n * (t -= 2.25 / d) * t + .9375 : n * (t -= 2.625 / d) * t + .984375
    }

    function io(t) {
      return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
    }

    function box(i, px, py, a) {
      x.save(), x.translate(px, py), x.rotate(a * Math.PI / 180), x.fillStyle = COL[i], x.beginPath(), x.roundRect(-9, -9, S, S, 2), x.fill(), x.restore()
    }

    function tw(i, rot) {
      var dy = 92 - (i + .5) * S - 92,
        r = rot * Math.PI / 180,
        c = Math.cos(r),
        s = Math.sin(r);
      return [41 + 9 * c - dy * s, 92 + 9 * s + dy * c]
    }

    function draw(t) {
      if (x.clearRect(0, 0, 100, 100), t < .75)
        for (var i = 0; i < 3; i++) {
          if (!((p = cl((t - .15 * i) / .35)) <= 0)) box(i, (q = tw(i, 0))[0], (q[1] + 20) * bounce(p) - 20, 0)
        } else if (t < 1.1) {
          var r = -70 * Math.pow(cl((t - .75) / .35), 2);
          for (i = 0; i < 3; i++) {
            box(i, (q = tw(i, r))[0], q[1], r)
          }
        } else {
          var p = io(cl((t - 1.1) / .6));
          for (i = 0; i < 3; i++) {
            var q = tw(i, -70),
              f = FIN[i];
            box(i, q[0] + (f[0] - q[0]) * p, q[1] + (f[1] - q[1]) * p, (f[2] + 70) * p - 70)
          }! function(p) {
            for (var j = 0; j < 3; j++) {
              var q = cl(3 * p - j);
              if (!(q <= 0)) {
                var a0 = ARC[j][0] * Math.PI / 180;
                x.strokeStyle = ARC[j][1], x.lineWidth = 8, x.beginPath(), x.arc(70, 62, 20, a0, a0 + 2.0944 * q), x.stroke()
              }
            }
          }(io(cl((t - 1.35) / .85)))
        }
    }

    function play() {
      if (!busy) {
        busy = !0;
        var t0 = performance.now();
        ! function f(now) {
          var t = (now - t0) / 1e3;
          draw(Math.min(t, 2.3)), t < 2.3 ? requestAnimationFrame(f) : busy = !1
        }(t0)
      }
    }
    cv._draw = draw, play();
    var a = cv.closest("a");
    a && a.addEventListener("mouseenter", play)
  }
  form.addEventListener("submit", async function(e) {
      e.preventDefault(), err.style.display = "none", btn.disabled = !0, btn.textContent = "Skickar...";
      try {
        if (!(await fetch(form.action, {
            method: "POST",
            body: new FormData(form),
            headers: {
              Accept: "application/json"
            }
          })).ok) throw 0;
        form.style.display = "none";
        var fdn = document.getElementById("f-done");
        fdn.style.display = "block", fdn.scrollIntoView({
          behavior: "smooth",
          block: "center"
        }), gtag("event", "generate_lead")
      } catch (x) {
        err.style.display = "block"
      } finally {
        btn.disabled = !1, btn.textContent = "Skicka"
      }
    }),
    function() {
      var a = document.querySelector("header .logo, nav .logo"),
        sv = a && a.querySelector("svg");
      if (sv && CanvasRenderingContext2D.prototype.roundRect) {
        var c = document.createElement("canvas");
        c.setAttribute("aria-hidden", "true"), c.style.cssText = "width:30px;height:30px;flex-shrink:0", sv.replaceWith(c), navLogo(c)
      }
    }()
}(),
function() {
  var f = document.getElementById("hero-ask");
  f && f.addEventListener("submit", function(e) {
    e.preventDefault();
    var b = f.querySelector("button");
    b.disabled = !0, b.textContent = "Skickar…", fetch(f.action, {
      method: "POST",
      body: new FormData(f),
      headers: {
        Accept: "application/json"
      }
    }).then(function(r) {
      if (!r.ok) throw 0;
      f.classList.add("sent"), document.getElementById("hero-ask-note").innerHTML = '<b style="color:#eeebe5">Tack! Jag hör av mig inom ett dygn.</b>'
    }).catch(function() {
      b.disabled = !1, b.textContent = "Försök igen"
    })
  })
}(),
function() {
  var t = document.getElementById("f-msg");

  function f() {
    t.style.height = "auto", t.style.height = t.scrollHeight + "px"
  }
  t && (t.addEventListener("input", f), f())
}(),
function() {
  var urls = ["dermaem.se", "gronaraden.se", "ekbackencafe.se", "solahar.se", "grenholms.se"],
    i = 0,
    views = [].slice.call(document.querySelectorAll(".hs-view,.hs-pview"));

  function load(n) {
    views.forEach(function(v) {
      var im = v.children[n];
      im && im.dataset.src && !im.src && (im.src = im.dataset.src)
    })
  }
  views.length && (load(1), setTimeout(function next() {
    var n = (i + 1) % urls.length;
    views.forEach(function(v) {
      var a = v.children[i],
        b = v.children[n];
      a && b && (a.style.transform = "translateY(var(--end))", b.style.transform = "", a.classList.remove("on"), b.offsetWidth, b.classList.add("on"))
    }), document.querySelectorAll(".hs-url").forEach(function(e) {
      e.textContent = urls[n]
    }), load(((i = n) + 1) % urls.length), setTimeout(next, 13600)
  }, 13600))
}(),
function() {
  var t = document.querySelector(".hero-ask textarea");

  function g() {
    t.style.height = "auto", t.style.height = t.scrollHeight + "px"
  }
  t && (t.addEventListener("input", g), g())
}()