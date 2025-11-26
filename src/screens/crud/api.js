import Config from 'react-native-config'; // yeh library environment variables ko manage kertea hai mtlb secret keys, sever addresses ko.or esko alg file (.env) may rkha jata hai.

const BASE_URL = Config.API_BASE_URL; // server ka main address (sara api requests isi addrs par jati hai)
const API_KEY = Config.API_KEY; // secret key hai (server es key ko check kerta hai ki request valid app se aa rha hai ya nhe)

export const createUser = async ({ firstName, lastName, age, email }) => {
  const response = await fetch(`${BASE_URL}/users`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': API_KEY, // ← API Key yahan add hogi
    },
    body: JSON.stringify({
      firstName,
      lastName,
      age,
      email,
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || 'Request failed');
  }

  return response.json();
};

// GET FUNCTION DECLARE

export const getAllUsers = async () => {
  const response = await fetch(`${BASE_URL}/users`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': API_KEY,
    },
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || 'Failed to fetch users');
  }
  return response.json();
};
