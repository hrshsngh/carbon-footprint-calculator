document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('carbon-form');
    const resultsCard = document.getElementById('results-card');
    const totalTonsEl = document.getElementById('total-tons');
    const feedbackText = document.getElementById('feedback-text');
    const resetBtn = document.getElementById('reset-btn');

    // Bars
    const transportBar = document.getElementById('transport-bar');
    const energyBar = document.getElementById('energy-bar');
    const dietBar = document.getElementById('diet-bar');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // 1. Gather Inputs
        const carMiles = parseFloat(document.getElementById('car-miles').value) || 0;
        const transitMiles = parseFloat(document.getElementById('transit-miles').value) || 0;
        const flights = parseFloat(document.getElementById('flights').value) || 0;
        
        const electricity = parseFloat(document.getElementById('electricity').value) || 0;
        const gas = parseFloat(document.getElementById('gas').value) || 0;
        
        const diet = document.getElementById('diet').value;

        // 2. Calculate Emissions (in Tons of CO2e per year)
        // Transport
        const carEmissions = (carMiles * 12 * 0.4) / 1000; // ~0.4kg CO2 per mile
        const transitEmissions = (transitMiles * 12 * 0.14) / 1000; // ~0.14kg CO2 per mile
        const flightEmissions = flights * 1.0; // Assume 1 ton per round trip average
        const transportTotal = carEmissions + transitEmissions + flightEmissions;

        // Energy
        const electricityEmissions = (electricity * 12 * 0.4) / 1000; // ~0.4kg CO2 per kWh
        const gasEmissions = (gas * 12 * 5.3) / 1000; // ~5.3kg CO2 per therm
        const energyTotal = electricityEmissions + gasEmissions;

        // Diet
        let dietTotal = 2.5; // average
        if (diet === 'meat-heavy') dietTotal = 3.3;
        if (diet === 'vegetarian') dietTotal = 1.7;
        if (diet === 'vegan') dietTotal = 1.5;

        // Total
        const totalEmissions = transportTotal + energyTotal + dietTotal;

        // 3. Update UI
        // Hide form, show results
        form.parentElement.classList.add('hidden');
        resultsCard.classList.remove('hidden');

        // Animate counter
        animateValue(totalTonsEl, 0, totalEmissions, 1500);

        // Animate Bars (Relative to max category)
        const maxCategory = Math.max(transportTotal, energyTotal, dietTotal, 1); // min 1 to avoid division by 0
        
        setTimeout(() => {
            transportBar.style.height = `${(transportTotal / maxCategory) * 100}%`;
            energyBar.style.height = `${(energyTotal / maxCategory) * 100}%`;
            dietBar.style.height = `${(dietTotal / maxCategory) * 100}%`;
        }, 100);

        // Feedback
        let feedback = "";
        const averageUS = 15; // Tons
        if (totalEmissions < 8) {
            feedback = "Amazing! Your footprint is significantly lower than the average. Keep up the excellent work for our planet! 🌍💚";
        } else if (totalEmissions < 15) {
            feedback = "Good job! You're below the average footprint. There's always room to improve, perhaps by reducing car travel or energy usage. 🌱";
        } else {
            feedback = "Your footprint is above average. Consider switching to renewable energy, reducing meat consumption, or taking public transit! 🚲💡";
        }
        feedbackText.textContent = feedback;
        
        // Scroll to results
        resultsCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    resetBtn.addEventListener('click', () => {
        resultsCard.classList.add('hidden');
        form.parentElement.classList.remove('hidden');
        
        // Reset bars
        transportBar.style.height = '0%';
        energyBar.style.height = '0%';
        dietBar.style.height = '0%';
        
        // Reset form
        form.reset();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Number animation helper
    function animateValue(obj, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            obj.innerHTML = (progress * (end - start) + start).toFixed(2);
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }
});
