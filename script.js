// --- Dark Mode Logic ---
const darkModeToggle = document.getElementById('darkModeToggle');
const htmlElement = document.documentElement;
const toggleBall = document.getElementById('toggleBall');
const sunIcon = document.getElementById('sunIcon');
const moonIcon = document.getElementById('moonIcon');

function setTheme(isDark) {
    htmlElement.classList.toggle('dark', isDark);
    if (isDark) {
        toggleBall.style.transform = 'translateX(24px)';
        sunIcon.classList.add('hidden');
        moonIcon.classList.remove('hidden');
    } else {
        toggleBall.style.transform = 'translateX(0)';
        sunIcon.classList.remove('hidden');
        moonIcon.classList.add('hidden');
    }
}

const savedTheme = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const initialThemeIsDark = savedTheme === 'dark' || (savedTheme === null && prefersDark);
setTheme(initialThemeIsDark);
darkModeToggle.checked = initialThemeIsDark;

darkModeToggle.addEventListener('change', () => {
    setTheme(darkModeToggle.checked);
    localStorage.setItem('theme', darkModeToggle.checked ? 'dark' : 'light');
});

// --- Unit Converter Logic ---
const categorySelect = document.getElementById('categorySelect');
const fromValueInput = document.getElementById('fromValue');
const fromUnitSelect = document.getElementById('fromUnit');
const toValueInput = document.getElementById('toValue');
const toUnitSelect = document.getElementById('toUnit');
const swapBtn = document.getElementById('swapBtn');
const calculateBtn = document.getElementById('calculateBtn');
const clearBtn = document.getElementById('clearBtn');

const units = {
    Length: {
        Meter: 1,
        Kilometer: 1000,
        Centimeter: 0.01,
        Millimeter: 0.001,
        Mile: 1609.34,
        Yard: 0.9144,
        Foot: 0.3048,
        Inch: 0.0254,
    },
    Weight: {
        Gram: 1,
        Kilogram: 1000,
        Milligram: 0.001,
        Pound: 453.592,
        Ounce: 28.3495,
    },
    Temperature: {
        Celsius: 'celsius',
        Fahrenheit: 'fahrenheit',
        Kelvin: 'kelvin',
    },
    Volume: {
        Liter: 1,
        Milliliter: 0.001,
        Gallon: 3.78541,
        Quart: 0.946353,
        Pint: 0.473176,
        Cup: 0.24,
    },
    Area: {
        'Square Meter': 1,
        'Square Kilometer': 1000000,
        'Square Mile': 2589990,
        'Acre': 4046.86,
        'Hectare': 10000,
    },
    Speed: {
        'Meters per Second': 1,
        'Kilometers per Hour': 0.277778,
        'Miles per Hour': 0.44704,
        'Feet per Second': 0.3048,
    },
    Time: {
        Second: 1,
        Minute: 60,
        Hour: 3600,
        Day: 86400,
        Week: 604800,
    }
};

function populateCategories() {
    for (const category in units) {
        const option = document.createElement('option');
        option.value = category;
        option.textContent = category;
        categorySelect.appendChild(option);
    }
}

function populateUnits() {
    const category = categorySelect.value;
    fromUnitSelect.innerHTML = '';
    toUnitSelect.innerHTML = '';

    for (const unit in units[category]) {
        const fromOption = document.createElement('option');
        fromOption.value = unit;
        fromOption.textContent = unit;
        fromUnitSelect.appendChild(fromOption);

        const toOption = document.createElement('option');
        toOption.value = unit;
        toOption.textContent = unit;
        toUnitSelect.appendChild(toOption);
    }
    
    // Set default different units
    fromUnitSelect.selectedIndex = 0;
    toUnitSelect.selectedIndex = 1;

    clearValues();
}

function convert() {
    const fromValue = parseFloat(fromValueInput.value);
    const fromUnit = fromUnitSelect.value;
    const toUnit = toUnitSelect.value;
    const category = categorySelect.value;
    
    if (isNaN(fromValue)) {
        toValueInput.value = '';
        return;
    }

    let result;
    if (category === 'Temperature') {
        result = convertTemperature(fromValue, fromUnit, toUnit);
    } else {
        const fromFactor = units[category][fromUnit];
        const toFactor = units[category][toUnit];
        result = (fromValue * fromFactor) / toFactor;
    }
    
    toValueInput.value = result.toFixed(4);
}

function convertTemperature(value, from, to) {
    if (from === to) return value;
    let celsius;
    // Convert to Celsius first
    if (from === 'Fahrenheit') celsius = (value - 32) * 5 / 9;
    else if (from === 'Kelvin') celsius = value - 273.15;
    else celsius = value;

    // Convert from Celsius to target unit
    if (to === 'Fahrenheit') return (celsius * 9 / 5) + 32;
    if (to === 'Kelvin') return celsius + 273.15;
    return celsius;
}

swapBtn.addEventListener('click', () => {
    const tempUnit = fromUnitSelect.value;
    fromUnitSelect.value = toUnitSelect.value;
    toUnitSelect.value = tempUnit;
    convert();
});

function clearValues() {
    fromValueInput.value = '';
    toValueInput.value = '';
}

clearBtn.addEventListener('click', clearValues);
calculateBtn.addEventListener('click', convert);
categorySelect.addEventListener('change', populateUnits);

document.addEventListener('DOMContentLoaded', () => {
    populateCategories();
    populateUnits();
});
