export function loadHeaderFooter() {
    console.log("Header/Footer loaded (can implement dynamically later)");
}

export function getParam(name) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
}
