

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

export async function fetchUsers() {
  try {
    // Simulated fake data — mimics what the database would return
    const users = [
      { id: "1", name: 'John Doe' },
      { id: "2", name: 'Amy Rose' },
      { id: "3", name: 'Jack Black' },
    ];

    // Simulate async behavior
    await new Promise((resolve) => setTimeout(resolve, 100)); // optional delay

    return users;
  } catch (err) {
    console.error('Simulated Error:', err);
    throw new Error('Failed to fetch brands (mock)');
  }
}

export async function fetchLocation() {
  try {
    // Simulated fake data — mimics what the database would return
    const locations = [
      { id: "1", name: 'HQ-ISM-ComputerRoom' },
      { id: "2", name: 'HQ-ISM-DataCenter' },
      { id: "3", name: 'HQ-HR' },
    ];

    // Simulate async behavior
    await new Promise((resolve) => setTimeout(resolve, 100)); // optional delay

    return locations;
  } catch (err) {
    console.error('Simulated Error:', err);
    throw new Error('Failed to fetch brands (mock)');
  }
}

