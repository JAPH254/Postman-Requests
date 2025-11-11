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
async function updateObject(id, updatedInfo = {}) {
  try {
    const res = await fetch(`${BASE_URL}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedInfo),
    });
    const data = await res.json();
    console.log(data)
    return data;
  } catch (err) {
    console.log(err)
  }
}

//  DELETE OBJECT 
async function deleteObject(id) {
  try {
    const res = await fetch(`${BASE_URL}/${id}`, {
      method: "DELETE",
    });
    console.log(
      res
    )
  } catch (err) {
    console.log(err)
  }
}

//  EXAMPLE USAGE

// (Uncomment to test)
getAllObjects();
getObjectById(1);
createObject(10, "Test Object", { year: 2025, price: 100 });
updateObject(10, { name: "Updated Test Object" });
deleteObject(10);

export { getAllObjects, getObjectById, createObject, updateObject, deleteObject };
