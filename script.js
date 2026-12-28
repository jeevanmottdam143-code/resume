
function downloadResume() {

    const resume = document.getElementById("resume");

    const options = {
        margin: 10,
        filename: "Jeevan_Mottadam_Resume.pdf",

        image: {
            type: "jpeg",
            quality: 0.98
        },

        html2canvas: {
            scale: 2,
            useCORS: true
        },

        jsPDF: {
            unit: "mm",
            format: "a4",
            orientation: "portrait"
        }
    };

    html2pdf()
        .set(options)
        .from(resume)
        .save();
}
