function updateClock(){
    const now = new Date();

    document.getElementById("clock").innerHTML =
        now.toLocaleTimeString("en-SG", {
            hour: "2-digit",
            minute: "2-digit"
        });

    document.getElementById("date").innerHTML =
        now.toLocaleDateString("en-SG", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });

    document.getElementById("lastUpdated").innerHTML =
        now.toLocaleString("en-SG");
}

updateClock();
setInterval(updateClock, 1000);

fetch("tasks.json")
    .then(response => response.json())
    .then(tasks => {

        tasks.sort((a, b) => {
            return new Date("2026 " + a.date + " " + a.start) -
                   new Date("2026 " + b.date + " " + b.start);
        });

        const taskList = document.getElementById("taskList");
        taskList.innerHTML = "";

        let pending = 0;
        let progress = 0;
        let completed = 0;

        tasks.forEach(task => {

            if(task.status === "Pending") pending++;
            if(task.status === "In Progress") progress++;
            if(task.status === "Completed") completed++;

            const statusClass = task.status.toLowerCase().replace(" ", "-");
            const priorityClass = task.priority.toLowerCase();

            taskList.innerHTML += `
                <div class="task-card ${statusClass}">
                    <div class="task-header">
                        <h3>${task.task}</h3>
                        <span class="priority ${priorityClass}">${task.priority}</span>
                    </div>

                    <p>📍 <b>Venue:</b> ${task.venue}</p>
                    <p>📅 <b>Event:</b> ${task.event}</p>
                    <p>🕒 <b>Time:</b> ${task.start} - ${task.end}</p>
                    <p>🛠 <b>Equipment:</b> ${task.equipment} (Qty: ${task.qty})</p>
                    <p>👷 <b>Assigned To:</b> ${task.assigned}</p>
                    <p>👤 <b>Requesting Officer:</b> ${task.requestor}</p>

                    <span class="status status-${statusClass}">
                        ${task.status}
                    </span>
                </div>
            `;
        });

        document.getElementById("totalTasks").innerHTML = tasks.length;
        document.getElementById("pendingTasks").innerHTML = pending;
        document.getElementById("progressTasks").innerHTML = progress;
        document.getElementById("completedTasks").innerHTML = completed;

        const main = tasks.find(task => task.priority === "High" && task.status !== "Completed") || tasks[0];

        document.getElementById("mainEvent").innerHTML = `
            <div class="main-event-title">${main.event}</div>
            <p><b>Venue:</b> ${main.venue}</p>
            <p><b>Time:</b> ${main.start} - ${main.end}</p>
            <p><b>Task:</b> ${main.task}</p>
            <p><b>Assigned To:</b> ${main.assigned}</p>
            <p><b>Requesting Officer:</b> ${main.requestor}</p>
        `;
    });