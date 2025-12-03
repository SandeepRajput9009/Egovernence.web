// Select elements
const nameInput = document.getElementById('nameInput');
const canvas = document.getElementById('certificateCanvas');
const ctx = canvas.getContext('2d');

// Function to load the certificate template image
function loadTemplate() {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.src = 'certificate-template.png'; // Add your certificate template path here
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(new Error("Template image could not be loaded"));
  });
}

// Function to generate the certificate
async function generateCertificate() {
  try {
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Load template image
    const template = await loadTemplate();
    
    // Draw the template on canvas
    ctx.drawImage(template, 0, 0, canvas.width, canvas.height);
    
    // Get name from input
    const name = nameInput.value;
    
    if (!name) {
      alert("Please enter a name");
      return;
    }

    // Add name to the certificate
    ctx.font = '30px Arial';
    ctx.fillStyle = '#333'; // Set text color
    ctx.textAlign = 'center';
    
    // Position the name
    const nameX = canvas.width / 2;
    const nameY = canvas.height / 2 + 100; // Adjusted Y to fit better on the template
    ctx.fillText(name, nameX, nameY);

    alert("Certificate generated! Click 'Download Certificate' to save.");
  } catch (error) {
    console.error("Error generating certificate:", error);
    alert("Could not generate the certificate. Please check the console for errors.");
  }
}

// Function to download the certificate
function downloadCertificate() {
  const link = document.createElement('a');
  link.href = canvas.toDataURL('image/png');
  link.download = 'certificate.png';
  link.click();
}


