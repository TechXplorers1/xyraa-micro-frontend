import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-partner',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './partner.component.html',
  styleUrl: './partner.component.css',
})
export class PartnerComponent {
  form = { company: '', name: '', email: '', phone: '', state: '', type: '', message: '' };
  submitted = signal(false);
  submitting = signal(false);

  benefits = [
    { icon: 'package', title: 'Wholesale Pricing', desc: 'Access exclusive distributor pricing with margins up to 40% on the full XYRAA catalogue.' },
    { icon: 'truck', title: 'Priority Fulfillment', desc: 'Dedicated logistics support with 24-hour dispatch for partner orders.' },
    { icon: 'users', title: 'Marketing Support', desc: 'Co-branded materials, social assets and dedicated account management.' },
    { icon: 'bar-chart', title: 'Sales Analytics', desc: 'Real-time sales dashboard and quarterly business reviews.' },
  ];

  states = ['Abia','Adamawa','Akwa Ibom','Anambra','Bauchi','Bayelsa','Benue','Borno','Cross River','Delta','Ebonyi','Edo','Ekiti','Enugu','FCT','Gombe','Imo','Jigawa','Kaduna','Kano','Katsina','Kebbi','Kogi','Kwara','Lagos','Nasarawa','Niger','Ogun','Ondo','Osun','Oyo','Plateau','Rivers','Sokoto','Taraba','Yobe','Zamfara'];

  handleSubmit(e: Event) {
    e.preventDefault();
    this.submitting.set(true);
    setTimeout(() => { this.submitting.set(false); this.submitted.set(true); }, 1400);
  }
}
