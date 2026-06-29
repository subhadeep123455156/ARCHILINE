function goStep2() {
    document.getElementById("step1").classList.remove("active");
    document.getElementById("step2").classList.add("active");

    document.getElementById("step1Indicator").classList.remove("active");
    document.getElementById("step2Indicator").classList.add("active");

    document.getElementById("progressFill").style.width = "100%";

    document.querySelector("#step2Indicator .step-circle").innerHTML = '<i class="ph ph-checks"></i>';
    document.querySelector("#step1Indicator .step-circle").innerHTML = '01';
}

function goStep1() {
    document.getElementById("step2").classList.remove("active");
    document.getElementById("step1").classList.add("active");

    document.getElementById("step2Indicator").classList.remove("active");
    document.getElementById("step1Indicator").classList.add("active");

    document.getElementById("progressFill").style.width = "50%";

    document.querySelector("#step1Indicator .step-circle").innerHTML = '<i class="ph ph-checks"></i>';
    document.querySelector("#step2Indicator .step-circle").innerHTML = '02';
}