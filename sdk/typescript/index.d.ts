export interface IdentifyRequest {
  image_url: string;
  plant_type: "indoor" | "outdoor" | "herb";
  confidence_threshold?: number;
}

export interface CareSchedule {
  water_frequency: "daily" | "weekly" | "monthly";
  light_requirements: "low" | "medium" | "high";
  feeding_schedule?: string;
}

export interface PlantIdentification {
  plant_name: string;
  confidence: number;
  care_schedule: CareSchedule;
  image_analysis: {
    color_tags: string[];
    edge_tags: string[];
  };
}
export interface IdentifyRequest {
  image_url: string;
  plant_type: "indoor" | "outdoor" | "herb";
  confidence_threshold?: number;
}

export interface CareSchedule {
  water_frequency: "daily" | "weekly" | "monthly";
  light_requirements: "low" | "medium" | "high";
  feeding_schedule?: string;
}

export interface PlantIdentification {
  plant_name: string;
  confidence: number;
  care_schedule: CareSchedule;
  image_analysis: {
    color_tags: string[];
    edge_tags: string[];
  };
}
