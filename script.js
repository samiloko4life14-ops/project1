const shapeSelect = document.getElementById('shape');
const fieldsContainer = document.getElementById('fields');
const form = document.getElementById('area-form');
const resultPanel = document.getElementById('result');
const resultValue = document.getElementById('result-value');
const resultNote = document.getElementById('result-note');

const shapeInputs = {
  rectangle: [
    { name: 'width', label: 'Width', placeholder: 'e.g. 8', unit: 'units' },
    { name: 'height', label: 'Height', placeholder: 'e.g. 5', unit: 'units' }
  ],
  square: [
    { name: 'side', label: 'Side length', placeholder: 'e.g. 6', unit: 'units' }
  ],
  circle: [
    { name: 'radius', label: 'Radius', placeholder: 'e.g. 4', unit: 'units' }
  ],
  triangle: [
    { name: 'base', label: 'Base', placeholder: 'e.g. 7', unit: 'units' },
    { name: 'height', label: 'Height', placeholder: 'e.g. 3', unit: 'units' }
  ],
  trapezoid: [
    { name: 'base1', label: 'Base 1', placeholder: 'e.g. 10', unit: 'units' },
    { name: 'base2', label: 'Base 2', placeholder: 'e.g. 6', unit: 'units' },
    { name: 'height', label: 'Height', placeholder: 'e.g. 4', unit: 'units' }
  ],
  ellipse: [
    { name: 'radiusX', label: 'Radius X', placeholder: 'e.g. 5', unit: 'units' },
    { name: 'radiusY', label: 'Radius Y', placeholder: 'e.g. 3', unit: 'units' }
  ],
  parallelogram: [
    { name: 'base', label: 'Base', placeholder: 'e.g. 8', unit: 'units' },
    { name: 'height', label: 'Height', placeholder: 'e.g. 5', unit: 'units' }
  ],
  rhombus: [
    { name: 'diagonal1', label: 'Diagonal 1', placeholder: 'e.g. 7', unit: 'units' },
    { name: 'diagonal2', label: 'Diagonal 2', placeholder: 'e.g. 4', unit: 'units' }
  ],
  kite: [
    { name: 'diagonal1', label: 'Diagonal 1', placeholder: 'e.g. 7', unit: 'units' },
    { name: 'diagonal2', label: 'Diagonal 2', placeholder: 'e.g. 5', unit: 'units' }
  ],
  sector: [
    { name: 'radius', label: 'Radius', placeholder: 'e.g. 6', unit: 'units' },
    { name: 'angle', label: 'Angle (degrees)', placeholder: 'e.g. 60', unit: '°' }
  ],
  polygon: [
    { name: 'sides', label: 'Number of sides', placeholder: 'e.g. 6', unit: 'sides' },
    { name: 'sideLength', label: 'Side length', placeholder: 'e.g. 4', unit: 'units' }
  ]
};

const formulaText = {
  rectangle: 'Area = width × height',
  square: 'Area = side × side',
  circle: 'Area = π × radius²',
  triangle: 'Area = (base × height) ÷ 2',
  trapezoid: 'Area = (base₁ + base₂) ÷ 2 × height',
  ellipse: 'Area = π × radiusX × radiusY',
  parallelogram: 'Area = base × height',
  rhombus: 'Area = (diagonal₁ × diagonal₂) ÷ 2',
  kite: 'Area = (diagonal₁ × diagonal₂) ÷ 2',
  sector: 'Area = π × radius² × angle ÷ 360',
  polygon: 'Area = n × s² ÷ (4 × tan(π ÷ n)) for a regular polygon'
};

function createInputField({ name, label, placeholder }) {
  const wrapper = document.createElement('div');
  wrapper.className = 'field-group';

  const fieldLabel = document.createElement('label');
  fieldLabel.htmlFor = name;
  fieldLabel.textContent = label;

  const input = document.createElement('input');
  input.id = name;
  input.name = name;
  input.type = 'number';
  input.min = '0';
  input.step = 'any';
  input.placeholder = placeholder;
  input.required = true;

  wrapper.append(fieldLabel, input);
  return wrapper;
}

function renderFields(shape) {
  fieldsContainer.innerHTML = '';
  const inputs = shapeInputs[shape] || [];

  if (inputs.length === 0) {
    fieldsContainer.innerHTML = '<p>Choose a shape to get started.</p>';
    return;
  }

  const row = document.createElement('div');
  row.className = 'field-row';

  inputs.forEach(field => {
    const fieldElement = createInputField(field);
    row.appendChild(fieldElement);
  });

  fieldsContainer.appendChild(row);
}

function parseValue(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
}

function computeArea(shape, values) {
  switch (shape) {
    case 'rectangle':
      return values.width * values.height;
    case 'square':
      return values.side * values.side;
    case 'circle':
      return Math.PI * values.radius * values.radius;
    case 'triangle':
      return 0.5 * values.base * values.height;
    case 'trapezoid':
      return 0.5 * (values.base1 + values.base2) * values.height;
    case 'ellipse':
      return Math.PI * values.radiusX * values.radiusY;
    case 'parallelogram':
      return values.base * values.height;
    case 'rhombus':
    case 'kite':
      return 0.5 * values.diagonal1 * values.diagonal2;
    case 'sector':
      return Math.PI * values.radius * values.radius * values.angle / 360;
    case 'polygon':
      if (values.sides < 3) return NaN;
      return (values.sides * Math.pow(values.sideLength, 2)) / (4 * Math.tan(Math.PI / values.sides));
    default:
      return NaN;
  }
}

function displayResult(area, shape) {
  if (!Number.isFinite(area) || area <= 0) {
    resultValue.textContent = 'Please enter valid positive values.';
    resultNote.textContent = formulaText[shape] || '';
    resultPanel.hidden = false;
    return;
  }

  const formatted = area.toLocaleString(undefined, { maximumFractionDigits: 2 });
  resultValue.textContent = `${formatted} square units`;
  resultNote.textContent = formulaText[shape] || 'Use the values above to compute the area.';
  resultPanel.hidden = false;
}

shapeSelect.addEventListener('change', () => {
  renderFields(shapeSelect.value);
  resultPanel.hidden = true;
});

form.addEventListener('submit', event => {
  event.preventDefault();
  const shape = shapeSelect.value;
  const formData = new FormData(form);
  const values = {};

  shapeInputs[shape].forEach(field => {
    values[field.name] = parseValue(formData.get(field.name));
  });

  const area = computeArea(shape, values);
  displayResult(area, shape);
});

renderFields(shapeSelect.value);
