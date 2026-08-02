(() => {
  const measurementId = "G-5TQEJ4TPLP";
  const consentKey = "jsim-analytics-consent";
  let analyticsLoaded = false;

  window.dataLayer = window.dataLayer || [];
  window.gtag =
    window.gtag ||
    function gtag() {
      window.dataLayer.push(arguments);
    };

  window.gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "denied",
  });
  window.gtag("set", "ads_data_redaction", true);

  function readConsent() {
    try {
      return window.localStorage.getItem(consentKey);
    } catch {
      return null;
    }
  }

  function saveConsent(value) {
    try {
      window.localStorage.setItem(consentKey, value);
    } catch {
      // 분석 동의는 저장소를 사용할 수 없는 환경에서도 현재 페이지에만 적용합니다.
    }
  }

  function loadAnalytics() {
    if (analyticsLoaded) return;
    analyticsLoaded = true;

    window.gtag("consent", "update", {
      analytics_storage: "granted",
    });
    window.gtag("js", new Date());
    window.gtag("config", measurementId, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
    document.head.append(script);
  }

  function denyAnalytics() {
    window.gtag("consent", "update", {
      analytics_storage: "denied",
    });
    saveConsent("denied");
  }

  function removeConsentNotice() {
    document.querySelector(".analytics-consent")?.remove();
  }

  function showConsentNotice() {
    removeConsentNotice();

    const notice = document.createElement("aside");
    notice.className = "analytics-consent";
    notice.setAttribute("aria-label", "방문 분석 설정");
    notice.innerHTML = `
      <p>
        더 나은 글을 만들기 위해 익명 방문 통계를 확인합니다.
      </p>
      <div class="analytics-consent__actions">
        <button type="button" data-analytics-consent="denied">사용하지 않기</button>
        <button type="button" class="is-primary" data-analytics-consent="granted">
          분석 허용
        </button>
      </div>
    `;

    notice
      .querySelector('[data-analytics-consent="granted"]')
      .addEventListener("click", () => {
        saveConsent("granted");
        loadAnalytics();
        removeConsentNotice();
      });

    notice
      .querySelector('[data-analytics-consent="denied"]')
      .addEventListener("click", () => {
        denyAnalytics();
        removeConsentNotice();
      });

    document.body.append(notice);
  }

  function initializeAnalytics() {
    const consent = readConsent();

    if (consent === "granted") {
      loadAnalytics();
    } else if (consent !== "denied") {
      showConsentNotice();
    }

    document
      .querySelector("[data-open-analytics-settings]")
      ?.addEventListener("click", showConsentNotice);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeAnalytics, { once: true });
  } else {
    initializeAnalytics();
  }
})();
