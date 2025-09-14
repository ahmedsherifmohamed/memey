const imageInput = document.getElementById('imageInput');
const topTextInput = document.getElementById('topText');
const bottomTextInput = document.getElementById('bottomText');
const generateBtn = document.getElementById('generateBtn');
const canvas = document.getElementById('memeCanvas');
const ctx = canvas.getContext('2d');

let image = new Image();

imageInput.addEventListener('change', function() {
    const file = imageInput.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            image.src = e.target.result;
            image.onload = function() {
                drawMeme();
            }
        }
        reader.readAsDataURL(file);
    }
});

generateBtn.addEventListener('click', drawMeme);

function drawMeme() {
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw image
    if (image.src) {
        // Fit image to canvas
        let ratio = Math.min(canvas.width / image.width, canvas.height / image.height);
        let imgWidth = image.width * ratio;
        let imgHeight = image.height * ratio;
        let x = (canvas.width - imgWidth) / 2;
        let y = (canvas.height - imgHeight) / 2;
        ctx.drawImage(image, x, y, imgWidth, imgHeight);
    }

    // Set text styles
    ctx.font = 'bold 40px Impact, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.strokeStyle = 'black';
    ctx.lineWidth = 4;
    ctx.fillStyle = 'white';

    // Draw top text
    let topText = topTextInput.value.toUpperCase();
    ctx.save();
    ctx.translate(canvas.width / 2, 50);
    ctx.strokeText(topText, 0, 0);
    ctx.fillText(topText, 0, 0);
    ctx.restore();

    // Draw bottom text
    let bottomText = bottomTextInput.value.toUpperCase();
    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height - 20);
    ctx.strokeText(bottomText, 0, 0);
    ctx.fillText(bottomText, 0, 0);
    ctx.restore();
}

const downloadBtn = document.getElementById('downloadBtn');
downloadBtn.addEventListener('click', function() {
    const link = document.createElement('a');
    link.download = 'meme.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
});