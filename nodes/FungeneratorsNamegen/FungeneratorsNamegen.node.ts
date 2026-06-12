import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class FungeneratorsNamegen implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Fungenerators Namegen',
                name: 'N8nDevFungeneratorsNamegen',
                icon: { light: 'file:./fungenerators-namegen.svg', dark: 'file:./fungenerators-namegen.dark.svg' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Fungenerators API generates random category-relevant names with many variations.',
                defaults: { name: 'Fungenerators Namegen' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevFungeneratorsNamegenApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
