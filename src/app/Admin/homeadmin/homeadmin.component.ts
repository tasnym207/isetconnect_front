import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { AdminService } from '../../Services/admin.service';
import Chart from 'chart.js/auto'; // Modification ici
import { DemandeService } from '../../Services/demande.service';
import 'chartjs-plugin-datalabels';
@Component({
  selector: 'app-homeadmin',
  standalone: true,
  imports: [],
  templateUrl: './homeadmin.component.html',
  styleUrl: './homeadmin.component.css'
})
export class HomeadminComponent implements OnInit {
  nbEtudiants: number = 0;
  @ViewChild('stageChart', { static: true }) stageChartRef!: ElementRef;
  public stageChart: any;

  // Supprimez 'private chart: Chart' du constructeur
  constructor(
    private adminService: AdminService,
    private demandeService: DemandeService
  ) { }

  ngOnInit(): void {
    this.adminService.countEtudiant().subscribe({
      next: (data: any) => {
        this.nbEtudiants = data;
        console.log('Structure des données:', JSON.stringify(data));
      },
      error: (err) => {
        console.error('Erreur API:', err);
      }
    });
    this.loadChartData();
  }

loadChartData(): void {
  this.demandeService.coutNbStageValidee().subscribe((valides) => {
    this.demandeService.coutNbStageRefusee().subscribe((echoues) => {
      const ctx = this.stageChartRef.nativeElement.getContext('2d');
      if (this.stageChart) {
        this.stageChart.destroy();
      }

      this.stageChart = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: ['Stages Validés', 'Stages Refusés'],
          datasets: [{
            label: 'Nombre de Stages',
            data: [valides, echoues],
            backgroundColor: [
              '#64c8a0', // Vert solide
              '#fa9696'  // Rouge solide
            ],
            borderColor: [
              '#50b478', // Bordure vert foncé
              '#f06464'  // Bordure rouge foncé
            ],
            borderWidth: 1
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: false
            },
            tooltip: {
              enabled: true,
              backgroundColor: 'rgba(0, 0, 0, 0.7)',
              titleFont: {
                size: 10,
                weight: 'bold'
              },
              bodyFont: {
                size: 10
              },
              callbacks: {
                label: (context) => {
                  const label = context.dataset.label || '';
                  const value = context.raw;
                  return `${label}: ${value}`;
                },
                title: (tooltipItems) => {
                  return tooltipItems[0].label;
                }
              }
            },
            datalabels: {
              display: false
            }
          },
          scales: {
            y: {
              beginAtZero: true,
              ticks: {
                font: {
                  size: 10
                },
                callback: function(value) {
                  return Number.isInteger(value) ? value : '';
                }
              },
              grid: {
                display: false
              }
            },
            x: {
              ticks: {
                font: {
                  size: 10
                }
              },
              grid: {
                display: false
              }
            }
          },
          animation: {
            duration: 1000
          }
        }
      });
    });
  });
}
}
