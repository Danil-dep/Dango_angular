import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-tables',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tables.html',
  styleUrls: ['./tables.css']
})
export class TablesComponent {
  showBookingForm = false;
  
  booking = {
    name: '',
    phone: '',
    email: '',
    date: '',
    time: '',
    guests: 2,
    comments: '',
    selectedTables: [] as string[]
  };

  tableRows = [
    // 1 ряд: 10, 09, 08, 07
    [
      { id: '10', active: false, capacity: '4' },
      { id: '09', active: false, capacity: '4' },
      { id: '08', active: false, capacity: '4' },
      { id: '07', active: false, capacity: '4' }
    ],
    // 2 ряд: 11, 12, 13 (со сдвигом вправо)
    [
      { id: '11', active: false, capacity: '2' },
      { id: '12', active: false, capacity: '2' },
      { id: '13', active: false, capacity: '2' }
    ],
    // 3 ряд: 01, 02, 03
    [
      { id: '01', active: false, capacity: '4' },
      { id: '02', active: false, capacity: '4' },
      { id: '03', active: false, capacity: '4' }
    ]
  ];

  verticalRow = [
    { id: '06', active: false, capacity: '4' },
    { id: '05', active: false, capacity: '4' },
    { id: '04', active: false, capacity: '4' }
  ];

  allTables = [
    ...this.tableRows.flat(),
    ...this.verticalRow
  ];

  get selectedTablesCount(): number {
    return this.booking.selectedTables.length;
  }

  get selectedTablesList(): string {
    return this.booking.selectedTables.join(', ');
  }

  toggleButton(table: any) {
    table.active = !table.active;
    
    if (table.active) {
      this.booking.selectedTables.push(table.id);
    } else {
      const index = this.booking.selectedTables.indexOf(table.id);
      if (index > -1) {
        this.booking.selectedTables.splice(index, 1);
      }
    }
    
    this.showBookingForm = this.booking.selectedTables.length > 0;
  }

  @HostListener('window:keydown', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent) {
    if (event.key >= '0' && event.key <= '9') {
      let buttonNumber: string;
      
      if (event.key === '0') {
        buttonNumber = '10';
      } else {
        const num = parseInt(event.key);
        buttonNumber = num < 10 ? `0${num}` : `${num}`;
      }
      
      const table = this.allTables.find(t => t.id === buttonNumber);
      if (table) {
        this.toggleButton(table);
        event.preventDefault();
      }
    }
    
    if (event.key === '1' && event.shiftKey) {
      const table = this.allTables.find(t => t.id === '11');
      if (table) {
        this.toggleButton(table);
        event.preventDefault();
      }
    }
    if (event.key === '2' && event.shiftKey) {
      const table = this.allTables.find(t => t.id === '12');
      if (table) {
        this.toggleButton(table);
        event.preventDefault();
      }
    }
    if (event.key === '3' && event.shiftKey) {
      const table = this.allTables.find(t => t.id === '13');
      if (table) {
        this.toggleButton(table);
        event.preventDefault();
      }
    }
  }

  closeForm() {
    this.showBookingForm = false;
    this.allTables.forEach(table => table.active = false);
    this.booking.selectedTables = [];
  }

  onSubmit() {
    alert(`Столики ${this.selectedTablesList} успешно забронированы!`);
    this.resetForm();
  }

  resetForm() {
    this.booking = {
      name: '',
      phone: '',
      email: '',
      date: '',
      time: '',
      guests: 2,
      comments: '',
      selectedTables: []
    };
    
    this.allTables.forEach(table => table.active = false);
    this.showBookingForm = false;
  }
}