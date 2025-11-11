// apiOperations.js

const BASE_URL = "https://api.restful-api.dev/objects";

// GET ALL OBJECTS 
async function getAllObjects() {
  try {
    const res = await fetch(BASE_URL);
    const data = await res.json();
    console.log(data)
    return data;
  } catch (err) {
    console.log(err)
  }
}

//  GET SINGLE OBJECT BY ID 
async function getObjectById(id) {
  try {
    const res = await fetch(`${BASE_URL}/${id}`);
    const data = await res.json();
    console.log(data)
    return data;
  } catch (err) {
    console.log(err)
  }
}

// CREATE NEW OBJECT
async function createObject(id, name, info = {}) {
  try {
    const res = await fetch(BASE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id,  
        name,
        data: info,
      }),
    });
    const data = await res.json();
    console.log(data)
    return data;
  } catch (err) {
    console.log(err)
  }
}

//  UPDATE OBJECT 
async function getObjects(ids) {
  try {
    const res = await fetch(`${BASE_URL}?ids=${ids.join(",")}`, {
      method: "GET",
    });
    const data = await res.json();
    console.log(data)
    return data;
  } catch (err) {
    console.log(err)
  } 
}



//  EXAMPLE USAGE
getAllObjects();
getObjectById(1);
createObject(10, "Test Object", { year: 2025, price: 100 });
getObjects([10, 7]);

export { getAllObjects, getObjectById, createObject , getObjects };
