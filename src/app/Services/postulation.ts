export class Postulation {
    constructor(
      public id: number,
      public nomCandidat: string,
      public email: string,
      public telephone: string,
      public cvPath: string,
      public datePostulation: Date,
      public offreId: number
    ) {}
  }
