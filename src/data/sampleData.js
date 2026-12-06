const sampleData = [
{sectionID:'about',
  sectionName:"About",
  subSections: [
    {subSectionID:"info",
      subSectionName:"General Infomation",
      content:[
        { key: "name", name: "Full name", value: "Nguyen Duy Hoai An" },
          { key: "nation", name: "Nation", value: "Viet Nam" },
          { key: "yob", name: "Born", value: 1991 }
      ]


    }

  ]
},






  {
    sectionID: 'edu',
    sectionName: "Education",
    subSections: [
      {
        subSectionID: 'VNU',
        subSectionName:'Vietnam National University',
        content: [
          { key: "school", name: "School", value: "VNU" },
          { key: "degree", name: "Degree", value: "bachelor" },
          { key: "year", name: "Year", value: 2024 }
        ]
      },
      {
        subSectionID: 'ou',
        subSectionName: 'Ho Chi Minh Open University',
        content: [
          { key: "school", name: "School", value: "OU" },
          { key: "degree", name: "Degree", value: "finance" },
          { key: "year", name: "Year", value: 2013 }
        ]
      }]
  },
  {
    sectionID: "word",
    sectionName: "Work",
    subSections: [
      {
        subSectionID: 'ccm',
        subSectionName:'Capital Aid Fund for Cooperative Member of HoChiMinh City',
        content: [
          { key: "position",name:"Position", value: "credit officer" },
          { key: "company",name:"Company", value: "CCM" },
          { key: "yearin",name:"Year In", value: 2015 },
          { key: "yearout",name:"Year Out", value: 2006 },
          { key: "ability", name:"Ability", value: ["Ky nang 1", "Ky nang 2"] }

        ]
      }
    ]
  }

]

export default sampleData
