const url = "pdf/book.pdf";

let pdfDoc = null;

pdfjsLib.getDocument(url).promise.then(function(pdf) {
    pdfDoc = pdf;

    for (let i = 1; i <= pdf.numPages; i++) {
        renderPage(i);
    }
});

function renderPage(num) {
    pdfDoc.getPage(num).then(function(page) {

        let viewport = page.getViewport({ scale: 1.5 });

        let canvas = document.createElement("canvas");
        let context = canvas.getContext("2d");

        canvas.width = viewport.width;
        canvas.height = viewport.height;

        let div = document.createElement("div");
        div.className = "page";

        div.appendChild(canvas);
        document.getElementById("book").appendChild(div);

        page.render({
            canvasContext: context,
            viewport: viewport
        });

        // УВЕЛИЧЕНИЕ ПО КЛИКУ
        canvas.addEventListener("click", () => {
            document.getElementById("modal").style.display = "block";
            document.getElementById("modal-img").src = canvas.toDataURL();
        });

        // После загрузки всех страниц — включаем книгу
        if (num === pdfDoc.numPages) {
            $("#book").turn({
                width: 900,
                height: 600,
                autoCenter: true,
                elevation: 50,
                gradients: true
            });
        }
    });
}

// Закрытие модалки
document.getElementById("close").onclick = function() {
    document.getElementById("modal").style.display = "none";
};