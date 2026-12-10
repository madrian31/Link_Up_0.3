import { useEffect, useMemo, useState } from "react";
import { useMembers } from "../../hooks/useMembers";
import { getAllAttendanceRecords } from "../../services/attendanceService";
import getSundaysPerMonth from "../../utils/getSundaysPerMonth";
import { toDateKey } from "../../utils/date";
import "./AttendanceBarChart.css";

const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

function getMonthlyAttendance(records, members, year) {
  const statusMap = new Map();
  records.forEach((r) => statusMap.set(`${r.memberId}_${r.date}`, r.status));

  return MONTHS.map((_, monthIndex) => {
    const sundays = getSundaysPerMonth(year, monthIndex);
    let attended = 0;

    members.forEach((member) => {
      sundays.forEach((sunday) => {
        if (statusMap.get(`${member.id}_${toDateKey(sunday)}`) === "Present") {
          attended++;
        }
      });
    });

    return { attended, total: members.length * sundays.length };
  });
}

export default function AttendanceBarChart({ year = new Date().getFullYear() }) {
  const { members } = useMembers();
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        const data = await getAllAttendanceRecords();
        if (!cancelled) setRecords(data);
      } catch (err) {
        console.error("Error fetching attendance records:", err);
        if (!cancelled) setError(err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const data = useMemo(
    () => getMonthlyAttendance(records, members, year),
    [records, members, year]
  );

  return (
    <div className="attendance-chart">
      <div className="chart-header">
        <div>
          <div className="chart-title">Overall attendance</div>
          <div className="chart-subtitle">Attendance rate of all members per month, {year}</div>
        </div>

        <div className="chart-legend">
          <span className="legend-item">
            <span className="legend-swatch legend-swatch-bar" />
            Attendance
          </span>
          <span className="legend-item">
            <span className="legend-swatch legend-swatch-perfect" />
            Perfect month
          </span>
        </div>
      </div>

      {loading && <p className="chart-status">Loading attendance...</p>}
      {error && <p className="chart-status">Couldn't load attendance. Try again.</p>}

      {!loading && !error && (
        <div className="chart-body">
          <div className="y-axis">
            <span style={{ top: -7 }}>100%</span>
            <span style={{ top: "calc(50% - 7px)" }}>50%</span>
            <span style={{ bottom: -7 }}>0%</span>
          </div>

          <div className="chart-main">
            <div className="plot-area">
              <div className="grid-line grid-line-top" />
              <div className="grid-line grid-line-middle" />
              <div className="grid-line grid-line-base" />

              <div className="bars">
                {MONTHS.map((month, i) => {
                  const { attended, total } = data[i];
                  const pct = total > 0 ? Math.round((attended / total) * 100) : 0;
                  const perfect = total > 0 && attended === total;

                  return (
                    <div
                      key={month}
                      className="bar-column"
                      title={`${month}: ${attended}/${total} present (${pct}%)`}
                    >
                      <div
                        className={`bar${perfect ? " bar-perfect" : ""}`}
                        style={{ height: `${pct}%` }}
                      >
                        <span className="bar-value">{pct}%</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="month-labels">
              {MONTHS.map((m) => (
                <div key={m} className="month-label">
                  {m}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}