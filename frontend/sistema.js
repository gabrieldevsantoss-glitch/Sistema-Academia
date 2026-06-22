const chaveAPI = '048586299amsh496aff07962292cp107d9djsndb51937e6a29'

export async function ListarExercicios() {



const url = 'https://exercisedb.p.rapidapi.com/exercises/exercise/0007';
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': chaveAPI,
		'x-rapidapi-host': 'exercisedb.p.rapidapi.com',
		'Content-Type': 'application/json'
	}
};

try {
	const response = await fetch(url, options);
	const result = await response.text();
	console.log(result);
} catch (error) {
	console.error(error);
}
}




export async function Imagens(IDexercicio) {
const url = `https://exercisedb.p.rapidapi.com/image?exerciseId=${IDexercicio}&resolution=180`;
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': chaveAPI,
		'x-rapidapi-host': 'exercisedb.p.rapidapi.com',
		'Content-Type': 'application/json'
	}
};

try {
	const response = await fetch(url, options);
	const blob = await response.blob()
	const img = URL.createObjectURL(blob)
	return img	
} catch (error) {
	console.error(error);
	return null
}
}

export async function MostrarPartCorpo() {

const url = 'https://exercisedb.p.rapidapi.com/exercises/bodyPartList';
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': chaveAPI ,
		'x-rapidapi-host': 'exercisedb.p.rapidapi.com',
		'Content-Type': 'application/json'
	}
};

try {
	const response = await fetch(url, options);
	const result = await response.json();
	return result
} catch (error) {
	console.error(error);
}
	
}


export async function BuscarExerciciosID(ID) {
	const url = `https://exercisedb.p.rapidapi.com/exercises/exercise/${ID}`;
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': chaveAPI,
		'x-rapidapi-host': 'exercisedb.p.rapidapi.com',
		'Content-Type': 'application/json'
	}
};

try {
	const response = await fetch(url, options);
	const result = await response.json();
	return result
} catch (error) {
	console.error(error);
}
}




export async function BuscarPorParteDoCorpo(nome) {
	const url = 'https://exercisedb.p.rapidapi.com/exercises/bodyPart/back?sortMethod=bodyPart&sortOrder=ascending&limit=10&offset=0';
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': chaveAPI,
		'x-rapidapi-host': 'exercisedb.p.rapidapi.com',
		'Content-Type': 'application/json'
	}
};

try {
	const response = await fetch(url, options);
	const result = await response.text();
	console.log(result);
} catch (error) {
	console.error(error);
}
}