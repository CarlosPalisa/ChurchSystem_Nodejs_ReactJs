// utils/eventsMapper.js

export function mapEventsDto(data) {
  return {
    name: data.name,
    church: data.church,
    dateInit: data.dateInit,
    dateEnd: data.dateEnd,
    hoursOfInit: data.hoursOfInit,
    hoursOfEnd: data.hoursOfEnd,
    location: data.location,
    duration: data.duration,
    activity: data.activity
   };
}