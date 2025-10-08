import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
/**
 * Interface para pegar as linhas e colunas da tabela.
 */
export interface PTTable {
  Columns: {
    Column: string[];
  };
  Row: PTTableElementRow[];
}

/**
 * Interface que representa uma celula na linha (ou seja o elemento). Pode receber String, Number, ou Null.
 */
export interface PTTableElementRow {
  Cell: (string | number | null)[];
}
/**
 * Interface que coverte o elemento do PTTableElementRow para um objeto.
 */
export interface PeriodicElement {
  [key: string]: string | number | null;
}

@Injectable({
  providedIn: 'root',
})
export class PTService {
  private apiUrl = 'http://localhost:3000/Table'; //endpoint do JSON Server (inicia com: json-server --watch PeriodicTableServer.json)

  constructor(private http: HttpClient) {}

  getElements(): Observable<PeriodicElement[]> {
    return this.http.get<PTTable>(this.apiUrl).pipe(
      map((data: PTTable) => {
        const columns = data.Columns.Column;
        return data.Row.map((row) => {
          const obj: PeriodicElement = {};
          columns.forEach((col, idx) => {
            obj[col] = row.Cell[idx];
          });
          return obj;
        });
      })
    );
  }
}
