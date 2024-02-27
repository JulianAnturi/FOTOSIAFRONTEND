const fetchServer = async (method, url, data) => {
    try {
      const response = await fetch(url, {
        method: method, // 'POST'
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        throw new Error(`Error: ${response.status}`);
      }
      return await response.json(); // Suponiendo que tu API responde con JSON
    } catch (error) {
      console.error("Error: ", error);
      return null; // O manejar el error de manera más específica
    }
  };

export default fetchServer
  