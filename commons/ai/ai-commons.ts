import { request } from '@playwright/test';
import config from '../../config/config.json';

export class AICommons {

    private requestContext: any;
    private response: any;

    //Common method to create the API request context 
    async intializeRequestContext() {
        this.requestContext = await request.newContext({
            baseURL: config.ai.ollama.base_url
        });
    }

    //Common method to get the response from the AI model. 
    async getResponse(model: string, prompt: string) {
        let endPoint = config.ai.ollama.endpoint;
        let requestBody = config.ai.ollama.payload;
        requestBody.model = model;
        requestBody.prompt = prompt;
        this.response = await this.requestContext.post(endPoint, { data: requestBody });
        const responseBody = await this.response.json();
        return responseBody['response'];
    }

}