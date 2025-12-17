// components/country-select/country-select.component.ts
import { Component, Input, Output, EventEmitter, forwardRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';
import { Country, getCountries, searchCountries } from '../../../countries';


@Component({
  selector: 'app-country-select',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './country-select-component.html',
  styleUrls: ['./country-select-component.css'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CountrySelectComponent),
      multi: true
    }
  ]
})
export class CountrySelectComponent implements ControlValueAccessor {
  @Input() placeholder = 'Sélectionnez un pays';
  @Input() showFlag = true;
  @Input() showPhoneCode = false;
  @Output() countrySelected = new EventEmitter<Country>();
  
  countries = getCountries();
  filteredCountries = [...this.countries];
  selectedCountry: Country | null = null;
  searchTerm = '';
  isOpen = false;
  
  private onChange: any = () => {};
  private onTouched: any = () => {};
  
  onSearchChange(): void {
    this.filteredCountries = searchCountries(this.searchTerm);
  }
  
  selectCountry(country: Country): void {
    this.selectedCountry = country;
    this.searchTerm = '';
    this.isOpen = false;
    
    this.onChange(country.code);
    this.onTouched();
    this.countrySelected.emit(country);
  }
  
  clearSelection(): void {
    this.selectedCountry = null;
    this.onChange(null);
    this.countrySelected.emit(null as any);
  }
  
  toggleDropdown(): void {
    this.isOpen = !this.isOpen;
    if (this.isOpen) {
      this.searchTerm = '';
      this.filteredCountries = [...this.countries];
      setTimeout(() => {
        const input = document.querySelector('.search-input') as HTMLInputElement;
        if (input) input.focus();
      }, 100);
    }
  }
  
  writeValue(value: string): void {
    if (value) {
      this.selectedCountry = this.countries.find(c => c.code === value) || null;
    } else {
      this.selectedCountry = null;
    }
  }
  
  registerOnChange(fn: any): void {
    this.onChange = fn;
  }
  
  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }
}