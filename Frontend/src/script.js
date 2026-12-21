
const API_BASE = "http://127.0.0.1:5000/api";

// ==========================================
// 1. DISPLAY CURRENT DATE
// ==========================================

const todayDate = document.getElementById("todayDate");

if (todayDate) {
    todayDate.textContent = new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}


// ==========================================
// 2. CHECK BACKEND CONNECTION
// ==========================================

async function checkBackend() {

    const status = document.getElementById("connectionStatus");
    const cardStatus = document.getElementById("backendCardStatus");
    const dot = document.querySelector(".status-dot");

    try {
        const response = await fetch(`${API_BASE}/health`);

        if (!response.ok) {
            throw new Error("Backend unavailable");
        }

        if (status) status.textContent = "Connected";
        if (cardStatus) cardStatus.textContent = "Connected successfully";
        if (dot) dot.style.background = "#16a34a";

    } catch (error) {

        if (status) status.textContent = "Disconnected";
        if (cardStatus) cardStatus.textContent = "Connection failed";
        if (dot) dot.style.background = "#dc2626";

        console.error("Backend Connection Error:", error);
    }
}

checkBackend();


// ==========================================
// 3. KEEP WEEKEND VALUE CONSISTENT WITH WEEKDAY
// ==========================================

const weekdayInput = document.getElementById("weekday");
const weekendInput = document.getElementById("is_weekend");

if (weekdayInput && weekendInput) {

    weekdayInput.addEventListener("change", function () {

        const day = Number(this.value);

        weekendInput.value =
            (day === 5 || day === 6) ? "1" : "0";
    });
}


// ==========================================
// 4. HANDLE TRAIN DELAY PREDICTION
// ==========================================

const predictionForm = document.getElementById("predictionForm");

if (predictionForm) {

    predictionForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const button = document.getElementById("predictButton");
        const resultCard = document.getElementById("resultCard");
        const errorMessage = document.getElementById("errorMessage");

        if (!button || !resultCard || !errorMessage) {
            console.error("Prediction form elements are missing.");
            return;
        }

        resultCard.classList.add("hidden");
        errorMessage.classList.add("hidden");

        // Collect input values
        const input = {

            train: Number(document.getElementById("train").value),

            station_code: document.getElementById("station_code")
                .value.trim().toUpperCase(),

            weekday: Number(document.getElementById("weekday").value),

            is_weekend: Number(document.getElementById("is_weekend").value),

            scheduled_arrival_hour: Number(
                document.getElementById("scheduled_arrival_hour").value
            ),

            scheduled_departure_hour: Number(
                document.getElementById("scheduled_departure_hour").value
            ),

            scheduled_arrival_minutes: Number(
                document.getElementById("scheduled_arrival_minutes").value
            ),

            scheduled_departure_minutes: Number(
                document.getElementById("scheduled_departure_minutes").value
            ),

            station_sequence: Number(
                document.getElementById("station_sequence").value
            ),

            previous_station_delay: Number(
                document.getElementById("previous_station_delay").value
            )
        };


        // Validate input
        if (
            !input.station_code ||
            !Number.isFinite(input.train) ||
            input.train <= 0 ||
            !Number.isInteger(input.weekday) ||
            input.weekday < 0 ||
            input.weekday > 6 ||
            ![0, 1].includes(input.is_weekend) ||
            !Number.isInteger(input.scheduled_arrival_hour) ||
            input.scheduled_arrival_hour < 0 ||
            input.scheduled_arrival_hour > 23 ||
            !Number.isInteger(input.scheduled_departure_hour) ||
            input.scheduled_departure_hour < 0 ||
            input.scheduled_departure_hour > 23 ||
            !Number.isFinite(input.scheduled_arrival_minutes) ||
            input.scheduled_arrival_minutes < 0 ||
            input.scheduled_arrival_minutes > 1439 ||
            !Number.isFinite(input.scheduled_departure_minutes) ||
            input.scheduled_departure_minutes < 0 ||
            input.scheduled_departure_minutes > 1439 ||
            !Number.isFinite(input.station_sequence) ||
            input.station_sequence < 1 ||
            !Number.isFinite(input.previous_station_delay)
        ) {

            errorMessage.textContent =
                "Please enter valid train, station and schedule details.";

            errorMessage.classList.remove("hidden");
            return;
        }


        // Show loading state
        button.disabled = true;
        button.textContent = "Predicting...";


        try {

            // Send input to Flask prediction API
            const response = await fetch(`${API_BASE}/predict`, {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(input)
            });


            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Prediction failed");
            }


            // Get prediction
            const delay = Number(data.predicted_delay_minutes);

            if (!Number.isFinite(delay)) {
                throw new Error("Invalid prediction received from the server.");
            }


            // ==================================
            // UPDATE DASHBOARD PREDICTION CARD
            // ==================================

            const overviewDelay =
                document.getElementById("overviewDelay");

            const overviewRisk =
                document.getElementById("overviewRisk");

            if (overviewDelay) {
                overviewDelay.textContent = Math.abs(delay).toFixed(2);
            }

            if (overviewRisk) {
                overviewRisk.textContent = data.status;
            }


            // ==================================
            // UPDATE PREDICTION RESULT
            // ==================================

            document.getElementById("resultStatus").textContent =
                data.status;

            document.getElementById("resultMinutes").textContent =
                Math.abs(delay).toFixed(2);


            let description;

            if (delay > 0) {

                description =
                    `The model estimates a delay of ${delay.toFixed(2)} minutes.`;

            } else if (delay < 0) {

                description =
                    `The model estimates an early arrival of ${Math.abs(delay).toFixed(2)} minutes.`;

            } else {

                description =
                    "The model estimates that the train will be on time.";
            }


            document.getElementById("resultDescription").textContent =
                description;


            // Show result
            resultCard.classList.remove("hidden");

            resultCard.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });


        } catch (error) {

            errorMessage.textContent = error.message;
            errorMessage.classList.remove("hidden");

            console.error("Prediction Error:", error);


        } finally {

            button.disabled = false;
            button.textContent = "Predict Train Delay →";
        }
    });
}


// ==========================================
// 5. LOAD HISTORICAL STATION ANALYTICS
// ==========================================

async function loadStationAnalytics() {

    const summary =
        document.getElementById("stationAnalyticsSummary");

    const chart =
        document.getElementById("stationChartBars");

    const message =
        document.getElementById("stationAnalyticsMessage");


    if (!summary || !chart || !message) {
        console.warn("Station analytics HTML elements are missing.");
        return;
    }


    try {

        const response = await fetch(
            `${API_BASE}/analytics/stations`
        );


        if (!response.ok) {
            throw new Error("Unable to load station analytics");
        }


        const data = await response.json();


        if (!data.success || !Array.isArray(data.stations)) {
            throw new Error(data.error || "Invalid analytics data");
        }


        // Display total number of stations
        summary.textContent =
            `${data.total_stations} stations analyzed from historical records`;


        // Select stations with at least 30 records
        const reliableStations = data.stations

            .filter(station => station.total_records >= 30)

            .sort((a, b) => b.average_delay - a.average_delay)

            .slice(0, 5);


        chart.innerHTML = "";


        if (reliableStations.length === 0) {

            message.textContent =
                "No stations have enough historical records for this comparison.";

            return;
        }


        // Find highest average delay
        const highestDelay = Math.max(
            ...reliableStations.map(station => station.average_delay),
            1
        );


        // Create chart bars
        reliableStations.forEach(station => {

            const column = document.createElement("div");
            column.className = "chart-column";


            const bar = document.createElement("div");
            bar.className = "bar";


            const height = Math.max(
                5,
                (station.average_delay / highestDelay) * 100
            );

            bar.style.height = `${height}%`;

            bar.title =
                `${station.station_code}: ${station.average_delay} minutes`;


            const label = document.createElement("span");

            label.textContent = station.station_code;


            const value = document.createElement("small");

            value.textContent =
                `${station.average_delay} min`;


            column.appendChild(bar);
            column.appendChild(label);
            column.appendChild(value);

            chart.appendChild(column);
        });


        message.textContent =
            "Top 5 stations by average recorded arrival delay (minimum 30 records).";


    } catch (error) {

        summary.textContent = "Station analytics unavailable";

        chart.innerHTML = "";

        message.textContent = error.message;

        console.error("Station Analytics Error:", error);
    }
}


// ==========================================
// 6. LOAD ANALYTICS WHEN DASHBOARD OPENS
// ==========================================

loadStationAnalytics();

// =====================================
// NEXT STATION FEATURE
// =====================================

const findNextStationButton = document.getElementById(
    "findNextStationButton"
);

if (findNextStationButton) {

    findNextStationButton.addEventListener("click", async function () {

        const train = document.getElementById("routeTrain").value.trim();
        const date = document.getElementById("routeDate").value;
        const currentStation = document.getElementById("currentStation").value.trim().toUpperCase();

        const resultBox = document.getElementById("nextStationResult");
        const errorBox = document.getElementById("nextStationError");

        resultBox.classList.add("hidden");
        errorBox.classList.add("hidden");

        if (!train || !date || !currentStation) {
            errorBox.textContent = "Please enter train number, date and current station.";
            errorBox.classList.remove("hidden");
            return;
        }

        findNextStationButton.disabled = true;
        findNextStationButton.textContent = "Finding next station...";

        try {

            const response = await fetch(
                `${API_BASE}/route/next-station?train=${encodeURIComponent(train)}&date=${encodeURIComponent(date)}&current_station=${encodeURIComponent(currentStation)}`
            );

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.error || "Unable to find next station.");
            }

            const route = data.route;

            if (route.message) {
                errorBox.textContent = route.message;
                errorBox.classList.remove("hidden");
                return;
            }

            document.getElementById("nextStationName").textContent =
                route.next_station;

            document.getElementById("nextStationTime").textContent =
                route.scheduled_arrival;

            document.getElementById("nextStationAverage").textContent =
                route.historical_average_delay !== null
                    ? route.historical_average_delay + " min"
                    : "Not available";

            document.getElementById("nextStationRecorded").textContent =
                route.recorded_arrival_delay !== null
                    ? route.recorded_arrival_delay + " min"
                    : "Not available";

            document.getElementById("nextStationRecords").textContent =
                route.historical_records;

            resultBox.classList.remove("hidden");

        } catch (error) {

            errorBox.textContent = error.message;
            errorBox.classList.remove("hidden");

        } finally {

            findNextStationButton.disabled = false;
            findNextStationButton.textContent = "Find Next Station →";

        }

    });

}
