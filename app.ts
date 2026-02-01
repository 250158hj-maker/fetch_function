// 非同期であることを確認するために連番の変数を使用している。本来は好ましくない
const URL1: string = "https://swapi.tech/api/people/1";
const URL2: string = "https://swapi.tech/api/people/2";
const URL3: string = "https://swapi.tech/api/people/3";
const URL4: string = "https://swapi.tech/api/people/4";
const URL5: string = "https://swapi.tech/api/people/5";

// fetchではPromiseに対応しているため、returnを用いてネストを深くならない
// (これだけでも可動性向上)
fetch(URL1)
  .then((response1): Promise<any> => {
    return response1.json();
  })
  .then((data1): Promise<Response> => {
    console.log(`data1 : ${data1.result.properties.name}`);
    return fetch(URL2);
  })
  .then((response2): Promise<any> => {
    return response2.json();
  })
  .then((data2): Promise<Response> => {
    console.log(`data2 : ${data2.result.properties.name}`);
    return fetch(URL3);
  })
  .then((response3): Promise<any> => {
    return response3.json();
  })
  .then((data3): void => {
    console.log(`data3 : ${data3.result.properties.name}`);
  })
  .catch((err): void => {
    console.log(err);
  });

/**
 * fetchによるHTTPリクエストの送信(async, awaitを使用)
 */
const loadPeoples = async (): Promise<void> => {
  try {
    const req4 = await fetch(URL4);
    const data4 = await req4.json();
    console.log(`data4 : ${data4.result.properties.name}`);

    const req5 = await fetch(URL5);
    const data5 = await req5.json();
    console.log(`data5 : ${data5.result.properties.name}`);
  } catch (err) {
    console.log(err);
  }
};

loadPeoples();
