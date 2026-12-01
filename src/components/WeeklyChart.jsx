import { Bar } from "react-chartjs-2";
import "chart.js/auto";

function WeeklyChart({ entries = [] }) {
  // Get the most recent seven days
  const today = new Date();
  //sets the time based on local time
  today.setHours(0, 0, 0, 0);

  //assigns the last week based on what the current date is
  const sevenDaysAgo = new Date(today);
  sevenDaysAgo.setDate(today.getDate() - 6);

  // Keep entries from the last seven days
  const weeklyEntries = entries.filter((entry) => {
    const entryDate = new Date(entry.date + "T00:00:00");

    // Checks to see if the entry date is within the last seven days
    return entryDate >= sevenDaysAgo && entryDate <= today;
  });

  // Put oldest entries first
  const chronologicalEntries = [...weeklyEntries].sort(
    (a, b) =>
      new Date(a.date + "T00:00:00") -
      new Date(b.date + "T00:00:00")
  );

  // Format the dates for the chart
  const labels = chronologicalEntries.map((entry) =>
    new Date(entry.date + "T00:00:00").toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    })
  );

  // Prepares the chart data
  const chartData = {
    labels,
    datasets: [
      {
        //sets the lables for the chart and the data to be displayed
        label: "Sleep (hrs)",
        data: chronologicalEntries.map((entry) => Number(entry.sleep)),
        backgroundColor: "rgba(137, 118, 168, 0.75)",
        categoryPercentage: 0.7,
        barPercentage: 0.8,
      },
      {
        label: "Study (hrs)",
        data: chronologicalEntries.map((entry) => Number(entry.study)),
        backgroundColor: "rgba(16, 13, 19, 0.75)",
        categoryPercentage: 0.7,
        barPercentage: 0.8,
      },
    ],
  };

  // Formats the charts' axis and legend
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: "top",
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: "Date",
        },
        grid: {
          display: true,
        },
      },
      y: {
        beginAtZero: true,
        max: 24,
        ticks: {
          stepSize: 6,
        },
        title: {
          display: true,
          text: "Hours",
        },
      },
    },
  };

  // Shows a message if there are no entries
  if (chronologicalEntries.length === 0) {
    return (
      <div className="weekly-chart">
        <h2>Sleep & Study Hours</h2>
        <p className="empty-message">
          No entries yet, log your first one!
        </p>
      </div>
    );
  }

  // Displays the weekly chart
  return (
    <div className="weekly-chart">
      <h2>Sleep & Study Hours</h2>
      <p>Your sleep and study activity over the last seven days.</p>
      <Bar options={chartOptions} data={chartData} />
    </div>
  );
}

export default WeeklyChart;

