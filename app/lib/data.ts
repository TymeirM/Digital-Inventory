

export async function fetchTypes() {
  try {
    // Simulated fake data — mimics what the database would return
    const types = [
      { id: "1", name: 'Monitor' },
      { id: "2", name: 'Laptop' },
      { id: "3", name: 'CPU' },
    ];

    // Simulate async behavior
    await new Promise((resolve) => setTimeout(resolve, 100)); // optional delay

    return types;
  } catch (err) {
    console.error('Simulated Error:', err);
    throw new Error('Failed to fetch types (mock)');
  }
}

export async function fetchBrands() {
  try {
    // Simulated fake data — mimics what the database would return
    const brands = [
      { id: "1", name: 'Apple' },
      { id: "2", name: 'Dell' },
      { id: "3", name: 'Lenovo' },
    ];

    // Simulate async behavior
    await new Promise((resolve) => setTimeout(resolve, 100)); // optional delay

    return brands;
  } catch (err) {
    console.error('Simulated Error:', err);
    throw new Error('Failed to fetch brands (mock)');
  }
}

