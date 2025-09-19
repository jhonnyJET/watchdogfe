import React from "react";
import Carousel from "./Carousel";

export default function Grid({ timeline, systems, eventsData }) {
  console.log("Rendering Grid with timeline:", timeline);
  console.log("Rendering Grid with systems:", systems);
  console.log("Rendering Grid with eventsData:", eventsData);

  return (
    <div
      className="grid-table"
      style={{
        gridTemplateColumns: `220px repeat(${timeline.length}, 360px)`
      }}
    >
      {/* Cabeçalho */}
      <div className="header-cell">System / Time</div>
      {timeline.map((time) => (
        <div key={time} className="header-cell">{time}</div>
      ))}

      {/* Linhas por sistema */}
      
      {systems.map((system) => (
        <>
        <div className="system-cell">{system}</div>
                <React.Fragment key={system}>          
          {timeline.map((time) => {
            const cellEvents = eventsData[system][time] || [];
            // Junta todos os jobOffers da célula em um único array
            const cellData = cellEvents.flatMap(e => JSON.parse(e) || []);

            return (
              <div key={time + system} className="event-cell">
                {cellData.length > 0 ? (
                  <Carousel items={cellData} system={system} />
                ) : (
                  <div style={{ fontSize: "10px", color: "#999" }}>No Jobs</div>
                )}
              </div>
            );
          })}
        </React.Fragment>
        </>
      ))}
    </div>
  );
}
