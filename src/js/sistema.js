const chaveAPI = 'dd57128801msh50b71bac6976998p1e2d64jsn5a89e88560bc'

export async function ListarExercicios(quantidade) {
	const url = `https://exercisedb.p.rapidapi.com/exercises?limit=${quantidade}&offset=0`;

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
		return result;
	} catch (error) {
		console.error(error);
		return [];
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
		},
	}

	try {
		const response = await fetch(url, options);
		const blob = await response.blob()
		const img = URL.createObjectURL(blob)
		return img
	} catch (error) {
		return null
	}
}

export async function PartesCorpo() {

	const url = 'https://exercisedb.p.rapidapi.com/exercises/bodyPartList';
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

export async function BuscarPorParteDoCorpo(nome, quantidade) {
	const url = `https://exercisedb.p.rapidapi.com/exercises/bodyPart/${nome}?sortMethod=bodyPart&sortOrder=ascending&limit=${quantidade}&offset=`;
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
		const result = await response.json();;
		return result
	} catch (error) {
		console.error(error);
	}

}

export async function BuscarEquipamentos() {
	const url = 'https://exercisedb.p.rapidapi.com/exercises/equipmentList';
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
		return result;
	} catch (error) {
		console.error(error);
	}
}

export async function BuscarPorEquipamento(nome, quantidade) {
	const url = `https://exercisedb.p.rapidapi.com/exercises/equipment/${nome}?sortMethod=equipment&sortOrder=ascending&limit=${quantidade}&offset=0`;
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
		return result;
	} catch (error) {
		console.error(error);
	}
}
