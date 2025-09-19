import React, { useState } from "react";

export default function Carousel({ items, system }) {
    const getFormattedDataBySytem = (itemsData, system) => {
    console.log(`Formatting data for system ${system}:`, itemsData);
    try {
      switch(system) {
      case "job_summary":
        const jsFormattedData = [];
        const jsJobOffersItems = itemsData.jobOffers.length > 0 ? 
          itemsData.jobOffers.map((jo, index) => (<div key={index + "jo"} style={{minWidth:"80px"}}>
                                          <div>Job Offers</div>
                                          <div>Order N°: <br /> {jo.orderNumber}</div>
                                          <div>JobType : <br />{jo.jobType}</div>
                                          <div>Status: <br />{jo.status}</div>
                                    </div>)) : null;
        const jsOngoingJobItems = itemsData.ongoingJob.length > 0 ? itemsData.ongoingJob.map((oj, index) => (
                                      <div key={index + "oj"} style={{minWidth:"80px"}}>
                                          <div>Ongoing Jobs</div>
                                          <div>Order N°: <br /> {oj.orderNumber}</div>
                                          <div>JobType : <br />{oj.jobType}</div>
                                          <div>Status: <br />{oj.status}</div>
                                    </div>)): null;

        const jsQueuedJobItems = itemsData.queuedJob.length > 0 ? itemsData.queuedJob.map((qj, index) => (
                                      <div key={index + "qj"} style={{minWidth:"80px"}}>
                                          <div>Queued Jobs</div>
                                          <div>Order N°: <br />{qj.orderNumber}</div>
                                          <div>JobType : <br />{qj.jobType}</div>
                                          <div>Status: <br />{qj.status}</div>
                                    </div>)) : null;
        if(jsJobOffersItems) jsFormattedData.push(jsJobOffersItems);
        if(jsOngoingJobItems) jsFormattedData.push(jsOngoingJobItems);
        if(jsQueuedJobItems) jsFormattedData.push(jsQueuedJobItems);
        return jsFormattedData;
      case "cos":
        const cosFormattedData = [];
        const cosJobOffersItems = itemsData.jobOffers.length > 0 ? 
          itemsData.jobOffers.map((jo, index) => (<div key={index + "jo"} style={{minWidth:"80px"}}>
                                          <div>Job Offers</div>
                                          <div>Order N°: <br /> {jo.orderNumber}</div>
                                          <div>JobType : <br />{jo.jobType}</div>
                                          <div>Status: <br />{jo.status}</div>
                                    </div>)) : null;
        const cosOngoingJobItems = itemsData.ongoingJob.length > 0 ? itemsData.ongoingJob.map((oj, index) => (
                                      <div key={index + "oj"} style={{minWidth:"80px"}}>
                                          <div>Ongoing Jobs</div>
                                          <div>Order N°: <br /> {oj.orderNumber}</div>
                                          <div>JobType : <br />{oj.jobType}</div>
                                          <div>Status: <br />{oj.status}</div>
                                    </div>)): null;

        const cosQueuedJobItems = itemsData.queuedJob.length > 0 ? itemsData.queuedJob.map((qj, index) => (
                                      <div key={index + "qj"} style={{minWidth:"80px"}}>
                                          <div>Queued Jobs</div>
                                          <div>Order N°: <br />{qj.orderNumber}</div>
                                          <div>JobType : <br />{qj.jobType}</div>
                                          <div>Status: <br />{qj.status}</div>
                                    </div>)) : null;

        if(cosJobOffersItems) cosFormattedData.push(cosJobOffersItems);
        if(cosOngoingJobItems) cosFormattedData.push(cosOngoingJobItems);
        if(cosQueuedJobItems) cosFormattedData.push(cosQueuedJobItems);
        return cosFormattedData;
      case "cmas":
        const cmasFormattedData = [];
        const cmasJobOffersItems = itemsData.jobOffers.length > 0 ? 
          itemsData.jobOffers.map((jo, index) => (<div key={index + "jo"} style={{minWidth:"80px"}}>
                                          <div>Job Offers</div>
                                          <div>Order N°: <br /> {jo.orderNumber}</div>
                                          <div>JobType : <br />{jo.jobType}</div>
                                          <div>Status: <br />{jo.status}</div>
                                    </div>)) : null;
        const cmasOngoingJobItems = itemsData.ongoingJob.length > 0 ? itemsData.ongoingJob.map((oj, index) => (
                                      <div key={index + "oj"} style={{minWidth:"80px"}}>
                                          <div>Ongoing Jobs</div>
                                          <div>Order N°: <br /> {oj.orderNumber}</div>
                                          <div>JobType : <br />{oj.jobType}</div>
                                          <div>Status: <br />{oj.status}</div>
                                    </div>)): null;

        const cmasQueuedJobItems = itemsData.queuedJob.length > 0 ? itemsData.queuedJob.map((qj, index) => (
                                      <div key={index + "qj"} style={{minWidth:"80px"}}>
                                          <div>Queued Jobs</div>
                                          <div>Order N°: <br />{qj.orderNumber}</div>
                                          <div>JobType : <br />{qj.jobType}</div>
                                          <div>Status: <br />{qj.status}</div>
                                    </div>)) : null;

        if(cmasJobOffersItems) cmasFormattedData.push(cmasJobOffersItems);
        if(cmasOngoingJobItems) cmasFormattedData.push(cmasOngoingJobItems);
        if(cmasQueuedJobItems) cmasFormattedData.push(cmasQueuedJobItems);
        return cmasFormattedData;
      case "change_log":
        const clFormattedData = [];
        const clFilteredJobItems = itemsData.filteredUpdateDeliveryStatuses.length > 0 ? 
          itemsData.filteredUpdateDeliveryStatuses.map((f, index) => (
                                    <div key={index + "f"} style={{minWidth:"80px"}}>
                                          <div>DeliveryId: <br /> {f.deliveryId}</div>
                                          <div>Timestamp: <br /> {f.timestamp}</div>
                                          <div>Status: <br /> {f.status}</div>
                                    </div>)) : null;

        const clOriginalJobItems = itemsData.originalUpdateDeliveryStatuses.length > 0 ? itemsData.originalUpdateDeliveryStatuses.map((o, index) => (
                                    <div key={index + "o"} style={{minWidth:"80px"}}>
                                          <div>DeliveryId: <br /> {o.deliveryId}</div>
                                          <div>Timestamp: <br /> {o.timestamp}</div>
                                          <div>Status: <br /> {o.status}</div>
                                    </div>)) : null;
        if(clFilteredJobItems) clFormattedData.push(clFilteredJobItems);
        if(clOriginalJobItems) clFormattedData.push(clOriginalJobItems);
        return clFormattedData;
      }
    } catch (error) {
      console.error(`Error parsing data for system ${system}:`, error);
      return [];
    }
  };

  const [index, setIndex] = useState(0);
  if (!items || items.length === 0) return null;

  const handlePrev = () => setIndex((i) => Math.max(0, i - 1));
  const handleNext = () => setIndex((i) => Math.min(items.length - 1, i + 1));

  const current = items[index];
  
  console.log("Carousel current item:", current, index, getFormattedDataBySytem(current, system));
  return (
    <div className="carousel">
      <button className="carousel-btn" onClick={handlePrev} disabled={index === 0}>
        ‹
      </button>
      <div className="carousel-track">
        <div className="carousel-item" style={{display: 'flex', flexDirection: 'row', alignItems: 'center'}}>
          {getFormattedDataBySytem(current, system).length > 0 ? getFormattedDataBySytem(current, system)[index] : <div style={{ fontSize: "10px", color: "#999" }}>No Jobs</div>}
        </div>
      </div>
      <button className="carousel-btn" onClick={handleNext} disabled={index === items.length - 1}>
        ›
      </button>
    </div>
  );
}
