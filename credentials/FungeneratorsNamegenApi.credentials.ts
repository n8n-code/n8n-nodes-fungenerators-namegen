import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class FungeneratorsNamegenApi implements ICredentialType {
        name = 'N8nDevFungeneratorsNamegenApi';

        displayName = 'Fungenerators Namegen API';

        icon: Icon = { light: 'file:../nodes/FungeneratorsNamegen/fungenerators-namegen.svg', dark: 'file:../nodes/FungeneratorsNamegen/fungenerators-namegen.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Fungenerators Namegen API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
