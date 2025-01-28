export interface TrainingMaterial {
  title: string;
  date: string;
  downloadUrl: string;
  size?: string;
}

export interface TrainingMaterialsData {
  presentations: TrainingMaterial[];
  manuals: TrainingMaterial[];
  guidelines: TrainingMaterial[];
  others: TrainingMaterial[];
}

export const getTrainingMaterials = async (): Promise<TrainingMaterialsData> => {
  // This would be replaced with an actual API call
  return {
    presentations: [
      {
        title: "AMRUT 2.0 Guidelines",
        date: "2024-01-05",
        downloadUrl: "/downloads/AMRUT2.0_Guidelines.pdf",
        size: "2.5 MB"
      },
      {
        title: "15th Finance Commission Guidelines",
        date: "2024-01-04",
        downloadUrl: "/downloads/15thFC_Guidelines.pdf",
        size: "1.8 MB"
      },
      {
        title: "SBM 2.0 Guidelines",
        date: "2024-01-03",
        downloadUrl: "/downloads/SBM2.0_Guidelines.pdf",
        size: "3.2 MB"
      }
    ],
    manuals: [
      {
        title: "User Manual - Building Permission Management System",
        date: "2024-01-05",
        downloadUrl: "/downloads/BPMS_Manual.pdf",
        size: "4.2 MB"
      },
      {
        title: "User Manual - Property Tax",
        date: "2024-01-04",
        downloadUrl: "/downloads/PropertyTax_Manual.pdf",
        size: "3.5 MB"
      },
      {
        title: "User Manual - Trade License",
        date: "2024-01-03",
        downloadUrl: "/downloads/TradeLicense_Manual.pdf",
        size: "2.8 MB"
      }
    ],
    guidelines: [
      {
        title: "Municipal Budget Preparation Guidelines",
        date: "2024-01-05",
        downloadUrl: "/downloads/Budget_Guidelines.pdf",
        size: "1.5 MB"
      },
      {
        title: "Municipal Account Code Guidelines",
        date: "2024-01-04",
        downloadUrl: "/downloads/Account_Code_Guidelines.pdf",
        size: "2.3 MB"
      },
      {
        title: "Municipal Works Guidelines",
        date: "2024-01-03",
        downloadUrl: "/downloads/Works_Guidelines.pdf",
        size: "3.1 MB"
      }
    ],
    others: [
      {
        title: "Municipal Administration Department Organization Structure",
        date: "2024-01-05",
        downloadUrl: "/downloads/MAD_Org_Structure.pdf",
        size: "1.2 MB"
      },
      {
        title: "Municipal Service Level Benchmarks",
        date: "2024-01-04",
        downloadUrl: "/downloads/Service_Benchmarks.pdf",
        size: "1.8 MB"
      },
      {
        title: "Municipal Best Practices Documentation",
        date: "2024-01-03",
        downloadUrl: "/downloads/Best_Practices.pdf",
        size: "2.5 MB"
      }
    ]
  };
};
