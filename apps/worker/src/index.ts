export interface Env {
  MY_DO: DurableObjectNamespace;
}

export class MyDurableObject {
  state: DurableObjectState;

  constructor(state: DurableObjectState) {
    this.state = state;
  }

  async fetch(request: Request): Promise<Response> {
    const count = ((await this.state.storage.get<number>("count")) ?? 0) + 1;
    await this.state.storage.put("count", count);
    return new Response(`Count: ${count}`);
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const id = env.MY_DO.idFromName("default");
    const stub = env.MY_DO.get(id);
    return stub.fetch(request);
  },
};
