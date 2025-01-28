export type ULBSection = {
  id: string;
  title: string;
  enabled: boolean;
  icon?: string;
  order?: number;
}

export type ULBConfig = {
  name: string;
  district: string;
  sections: ULBSection[];
} 