const peopleApiUrl: string = "https://swapi.tech/api/people/1";
const peopleApiUr2: string = "https://swapi.tech/api/people/2";
const peopleApiUr3: string = "https://swapi.tech/api/people/3";

// fetchではPromiseに対応しているため、returnを用いてネストを深くならない
// (これだけでも可動性向上)
fetch(peopleApiUrl)
  .then((response): Promise<any> => {
    return response.json();
  })
  .then((data): Promise<Response> => {
    console.log(data.result.properties);
    return fetch(peopleApiUr2);
  })
  .then((response): Promise<any> => {
    return response.json();
  })
  .then((data): Promise<Response> => {
    console.log(data.result.properties);
    return fetch(peopleApiUr3);
  })
  .then((response): Promise<any> => {
    return response.json();
  })
  .then((data): void => {
    console.log(data.result.properties);
  })
  .catch((err): void => {
    console.log(err);
  });
