
"use strict";

/* ==================================================
   CONFIGURATION
================================================== */

const CONFIG = window.APP_CONFIG;

const API_BASE_URL = CONFIG.API_BASE_URL.replace(/\/+$/, "");


/* ==================================================
   DOM ELEMENTS
================================================== */

const elements = {

    frontendHost:
        document.getElementById("frontend-host"),

    frontendServer:
        document.getElementById("frontend-server"),

    backendHost:
        document.getElementById("backend-host"),

    backendStatus:
        document.getElementById("backend-status"),

    backendStatusText:
        document.getElementById("backend-status-text"),

    healthStatus:
        document.getElementById("health-status"),

    appName:
        document.getElementById("app-name"),

    appEnvironment:
        document.getElementById("app-environment"),

    appVersion:
        document.getElementById("app-version"),

    appMessage:
        document.getElementById("app-message"),

    messageBox:
        document.getElementById("message-box"),

    responseTime:
        document.getElementById("response-time"),

    lastUpdated:
        document.getElementById("last-updated"),

    refreshButton:
        document.getElementById("refresh-button"),

    endpointSelect:
        document.getElementById("endpoint-select"),

    requestButton:
        document.getElementById("request-button"),

    requestUrl:
        document.getElementById("request-url"),

    httpStatus:
        document.getElementById("http-status"),

    apiResponse:
        document.getElementById("api-response"),

    copyButton:
        document.getElementById("copy-button"),

    docsLink:
        document.getElementById("docs-link")

};


/* ==================================================
   APPLICATION STATE
================================================== */

const state = {
    refreshing: false,
    requesting: false,
    hasResponse: false
};


/* ==================================================
   URL HELPER
================================================== */

function buildApiUrl(endpoint) {

    const normalizedEndpoint = endpoint.startsWith("/")
        ? endpoint
        : `/${endpoint}`;

    return `${API_BASE_URL}${normalizedEndpoint}`;

}


/* ==================================================
   FETCH API
================================================== */

async function fetchApi(endpoint) {

    const url = buildApiUrl(endpoint);

    const controller = new AbortController();

    const timeout = setTimeout(() => {

        controller.abort();

    }, CONFIG.REQUEST_TIMEOUT);

    const startedAt = performance.now();

    try {

        const response = await fetch(url, {

            method: "GET",

            headers: {
                "Accept": "application/json"
            },

            cache: "no-store",

            signal: controller.signal

        });

        const responseText = await response.text();

        const elapsed = Math.round(
            performance.now() - startedAt
        );

        let data;

        try {

            data = JSON.parse(responseText);

        } catch {

            data = responseText;

        }

        return {

            ok: response.ok,

            status: response.status,

            statusText: response.statusText,

            data: data,

            elapsed: elapsed,

            url: url

        };

    } finally {

        clearTimeout(timeout);

    }

}


/* ==================================================
   STATUS MANAGEMENT
================================================== */

function setBackendStatus(status, label) {

    elements.backendStatus.className =
        `status ${status}`;

    elements.backendStatusText.textContent = label;

}


function updateTimestamp() {

    elements.lastUpdated.textContent =
        new Intl.DateTimeFormat("id-ID", {

            dateStyle: "medium",

            timeStyle: "medium"

        }).format(new Date());

}


function setMessage(message, isError = false) {

    elements.appMessage.textContent = message;

    elements.messageBox.classList.toggle(
        "error",
        isError
    );

}


function formatError(error) {

    if (error.name === "AbortError") {

        return "Request timeout. Back-end tidak merespons.";

    }

    if (error instanceof TypeError) {

        return (
            "API tidak dapat diakses. Periksa back-end, " +
            "alamat API, jaringan, dan konfigurasi CORS."
        );

    }

    return error.message || "Terjadi kesalahan.";

}


/* ==================================================
   APPLICATION OVERVIEW
================================================== */

async function refreshDashboard() {

    if (state.refreshing) {

        return;

    }

    state.refreshing = true;

    elements.refreshButton.disabled = true;

    setBackendStatus("pending", "Checking");

    elements.healthStatus.textContent = "Checking";

    try {

        const [application, health] = await Promise.all([

            fetchApi("/"),

            fetchApi("/health")

        ]);

        if (!application.ok) {

            throw new Error(
                `Application API: HTTP ${application.status}`
            );

        }

        if (!health.ok) {

            throw new Error(
                `Health API: HTTP ${health.status}`
            );

        }

        if (
            !application.data ||
            typeof application.data !== "object"
        ) {

            throw new Error(
                "Format respons aplikasi tidak valid."
            );

        }

        const appData = application.data;

        const healthData = health.data;

        elements.appName.textContent =
            appData.app ?? "—";

        elements.appEnvironment.textContent =
            appData.environment ?? "—";

        elements.appVersion.textContent =
            appData.version ?? "—";

        elements.responseTime.textContent =
            `${application.elapsed} ms`;

        const isHealthy =
            healthData?.status === "healthy";

        elements.healthStatus.textContent =
            isHealthy ? "Healthy" : "Unhealthy";

        if (isHealthy) {

            setBackendStatus("online", "Connected");

            setMessage(
                appData.message ??
                "Back-end berhasil merespons."
            );

        } else {

            setBackendStatus("offline", "Unhealthy");

            setMessage(
                "API merespons, tetapi health check gagal.",
                true
            );

        }

    } catch (error) {

        setBackendStatus("offline", "Unavailable");

        elements.healthStatus.textContent = "Unavailable";

        elements.appName.textContent = "—";

        elements.appEnvironment.textContent = "—";

        elements.appVersion.textContent = "—";

        elements.responseTime.textContent = "—";

        setMessage(formatError(error), true);

    } finally {

        updateTimestamp();

        state.refreshing = false;

        elements.refreshButton.disabled = false;

    }

}


/* ==================================================
   API EXPLORER
================================================== */

function updateRequestUrl() {

    const endpoint = elements.endpointSelect.value;

    elements.requestUrl.textContent =
        buildApiUrl(endpoint);

}


async function sendRequest() {

    if (state.requesting) {

        return;

    }

    state.requesting = true;

    state.hasResponse = false;

    elements.requestButton.disabled = true;

    elements.endpointSelect.disabled = true;

    elements.copyButton.disabled = true;

    elements.requestButton.textContent = "Sending...";

    elements.httpStatus.className = "";

    elements.httpStatus.textContent = "Loading";

    elements.apiResponse.textContent =
        "Mengirim request ke back-end...";

    updateRequestUrl();

    try {

        const endpoint = elements.endpointSelect.value;

        const result = await fetchApi(endpoint);

        elements.httpStatus.textContent =
            `${result.status} ${result.statusText}`.trim();

        elements.httpStatus.className =
            result.ok ? "success" : "error";

        elements.apiResponse.textContent =
            typeof result.data === "string"

                ? result.data

                : JSON.stringify(result.data, null, 4);

        state.hasResponse = true;

    } catch (error) {

        elements.httpStatus.textContent = "Request Failed";

        elements.httpStatus.className = "error";

        elements.apiResponse.textContent = JSON.stringify({

            error: formatError(error),

            url: buildApiUrl(
                elements.endpointSelect.value
            )

        }, null, 4);

    } finally {

        state.requesting = false;

        elements.requestButton.disabled = false;

        elements.endpointSelect.disabled = false;

        elements.copyButton.disabled = !state.hasResponse;

        elements.requestButton.textContent =
            "Send Request";

    }

}


/* ==================================================
   COPY JSON RESPONSE
================================================== */

async function copyResponse() {

    if (!state.hasResponse) {

        return;

    }

    const text = elements.apiResponse.textContent;

    try {

        if (navigator.clipboard && window.isSecureContext) {

            await navigator.clipboard.writeText(text);

        } else {

            // Fallback for HTTP deployment.
            const selection = window.getSelection();

            const range = document.createRange();

            range.selectNodeContents(elements.apiResponse);

            selection.removeAllRanges();

            selection.addRange(range);

            const copied = document.execCommand("copy");

            selection.removeAllRanges();

            if (!copied) {

                throw new Error("Copy unavailable");

            }

        }

        elements.copyButton.textContent = "Copied!";

    } catch {

        elements.copyButton.textContent = "Select & Copy";

    }

    setTimeout(() => {

        elements.copyButton.textContent = "Copy";

    }, 1800);

}


/* ==================================================
   EVENT LISTENERS
================================================== */

elements.refreshButton.addEventListener(
    "click",
    refreshDashboard
);

elements.requestButton.addEventListener(
    "click",
    sendRequest
);

elements.endpointSelect.addEventListener(
    "change",
    () => {

        updateRequestUrl();

        state.hasResponse = false;

        elements.copyButton.disabled = true;

        elements.httpStatus.className = "";

        elements.httpStatus.textContent = "Waiting";

        elements.apiResponse.textContent =
            "Klik Send Request untuk menguji endpoint.";

    }
);

elements.copyButton.addEventListener(
    "click",
    copyResponse
);


/* ==================================================
   INITIALIZATION
================================================== */

async function initialize() {

    elements.frontendHost.textContent =
        window.location.host || "Local File";

    elements.frontendServer.textContent =
        CONFIG.WEB_SERVER;

    elements.backendHost.textContent =
        new URL(API_BASE_URL).host;

    elements.docsLink.href =
        buildApiUrl("/docs");

    elements.copyButton.disabled = true;

    updateRequestUrl();

    await Promise.all([

        refreshDashboard(),

        sendRequest()

    ]);

    if (CONFIG.REFRESH_INTERVAL > 0) {

        setInterval(() => {

            if (!document.hidden) {

                refreshDashboard();

            }

        }, CONFIG.REFRESH_INTERVAL);

    }

}


initialize();
