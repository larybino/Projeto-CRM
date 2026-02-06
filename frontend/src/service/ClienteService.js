import BaseService from "./BaseService";

class ClientesService extends BaseService {
  constructor() {
    super("/clientes");
  }

}
export default ClientesService;