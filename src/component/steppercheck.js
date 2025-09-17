import React from "react";
import moment from "moment";
import "../App.css";

const timelineSteps = [
  { date: "2025-04-05", title: "Step 1: Initial Setup" },
  { date: "2025-05-07", title: "Step 2: Mid-Year Review" },
  { date: "2025-09-09", title: "Step 3: Pre-transfer Check" },
  { date: "2025-10-10", title: "Step 4: Transfer Complete" },
];

const Timelinestepper =()=> {
  const today = moment();

  return (
    <div className="timeline-wrapper">
      <div className="timeline-line">
        {timelineSteps.map((step, index) => {
          const isComplete = moment(step.date).isSameOrBefore(today, "day");
          const isLast = index === timelineSteps.length - 1;

          return (
            <React.Fragment key={index}>
              <div className="timeline-point">
                <div className="tick-wrapper">
                  <div className={`tick ${isComplete ? "complete" : "upcoming"}`}>✔</div>
                  {!isLast && (
                    <div
                      className={`timeline-segment ${
                        moment(timelineSteps[index + 1].date).isSameOrBefore(today, "day")
                          ? "complete"
                          : "upcoming"
                      }`}
                    ></div>
                  )}
                </div>
                <div className="text-wrapper">
                  <div className="tooltip-date">
                    {moment(step.date).format("D MMM 'YY")}
                  </div>
                  <div className="tooltip-title">{step.title}</div>
                </div>
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}

export default Timelinestepper;








