function trackPackage() {
    let code = document.getElementById("trackInput").value.toUpperCase();
    let result = document.getElementById("result");

    let packages = JSON.parse(localStorage.getItem("packages")) || {};

    if (packages[code]) {
        result.innerHTML = packages[code];
    } else {
        result.innerHTML = "❌ Kod tapılmadı";
    }
}