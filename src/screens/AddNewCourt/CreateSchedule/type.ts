export interface TimeSlot {
  startTime: string | null;
  endTime: string | null;
}

export interface ScheduleState {
  [key: string]: TimeSlot[];
}
export interface ScheduleInput {
  [day: string]: Array<{
    startTime: string | null;
    endTime: string | null;
  }>;
}

export interface Availability {
  day: string;
  start_time: string;
  end_time: string;
}

export interface ApiPayload {
  location_availabilities: Availability[];
}
export interface LocationAvailability {
  ID: number;
  location_id: number;
  court_id: number;
  day: string;
  start_time: string;
  end_time: string;
  description: string;
  play_type: string;
  created_at: string;
  updated_at: string;
  deleted_at: null | string;
}