let timerInterval = null; 

function startTicketCountdown(durationInSeconds) {
    if (timerInterval !== null) {
        clearInterval(timerInterval);
    }

    const TOTAL_TICKET_LIFETIME = 3600; 
    let timeRemaining = durationInSeconds;
    
    const timerDisplay = document.getElementById('countdownTimer');
    const progressBar = document.querySelector('.animated-progress-bar');

    function updateTimerUI() {
        let minutes = Math.floor(timeRemaining / 60);
        let seconds = timeRemaining % 60;

        minutes = minutes < 10 ? '0' + minutes : minutes;
        seconds = seconds < 10 ? '0' + seconds : seconds;

        timerDisplay.innerText = minutes + ':' + seconds;

        let widthPercentage = (timeRemaining / TOTAL_TICKET_LIFETIME) * 100;
        progressBar.style.width = widthPercentage + '%';

        if (timeRemaining <= 0) {
            clearInterval(timerInterval);
            timerDisplay.innerText = "00:00";
            progressBar.style.width = '0%';
        }
        timeRemaining--;
    }

    updateTimerUI();
    timerInterval = setInterval(updateTimerUI, 1000);
}

function generateTicket() {
    const chosenRoute = document.getElementById('zoneSelect').value;
    const chosenZoneNum = document.getElementById('zoneNum').value;
    const chosenFareType = document.getElementById('fareType').value;

    document.getElementById('headerTicketType').innerText = chosenFareType;
    document.getElementById('displayRoute').innerText = chosenRoute;
    document.getElementById('displayZoneNum').innerText = chosenZoneNum;

    const mockTicketId = 'NJTRN-' + Math.random().toString(16).slice(2, 8).toUpperCase();
    const payloadData = {
        id: mockTicketId,
        route: chosenRoute,
        zone: chosenZoneNum,
        fare: chosenFareType,
        generatedAt: new Date().toISOString()
    };
    const qrPayloadString = JSON.stringify(payloadData);

    const qrcodeContainer = document.getElementById('qrcode');
    qrcodeContainer.innerHTML = ''; 

    new QRCode(qrcodeContainer, {
        text: qrPayloadString,
        width: 180, 
        height: 180,
        colorDark : "#000000",
        colorLight : "#ffffff"
    });

    startTicketCountdown(2301);
}

// --- FULLSCREEN INTERACTION ENGINE ---
// Toggles fullscreen mode when tapping the mobile screen preview container
function toggleFullscreenView() {
    const mobileContainer = document.querySelector('.mobile-frame');

    if (!document.fullscreenElement &&    // Standard browsers
        !document.webkitFullscreenElement && // Safari / iOS support
        !document.msFullscreenElement) { 
        
        // Enter Fullscreen mode smoothly across browser vendors
        if (mobileContainer.requestFullscreen) {
            mobileContainer.requestFullscreen();
        } else if (mobileContainer.webkitRequestFullscreen) {
            mobileContainer.webkitRequestFullscreen(); // Handles mobile Safari engines
        } else if (mobileContainer.msRequestFullscreen) {
            mobileContainer.msRequestFullscreen();
        }
    } else {
        // Exit Fullscreen mode cleanly if already maximized
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }
    }
}

window.onload = function() {
    generateTicket();

    // Bind the toggle engine specifically to your ticket rendering frame
    const mobileContainer = document.querySelector('.mobile-frame');
    mobileContainer.addEventListener('click', toggleFullscreenView);
};