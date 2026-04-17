const { ChromaClient, EmbeddingFunction, OpenAIEmbeddingFunction } = require('chromadb');
const { RecursiveCharacterTextSplitter } = require('langchain/text_splitter');
const { TransformersEmbeddingFunction } = require('chromadb');
// const embedder = new OpenAIEmbeddingFunction({ openai_api_key: process.env.OPENAI_API_KEY });
class VectorDBUtils {
    constructor() {


        // const persistDirectory = path.join(process.cwd(), 'vector_database');
        // this.client = new ChromaClient({
        //     path: persistDirectory,
        //     settings: {
        //         persist_directory: persistDirectory,
        //         is_persistent: true
        //     }
        // });
        this.collectionName = 'local_docmnttss';
    }
    async initdb(req_prms) {
        console.log("req_prms", req_prms)
        this.client = new ChromaClient({
            path: "http://127.0.0.1:8000"
            // path: path.join(process.cwd(), 'chroma_db'), // This will create a chroma_db directory in your project root
        });
        this.embedder = new TransformersEmbeddingFunction({
            model_name: "Xenova/all-MiniLM-L6-v2"  // A lightweight but effective model
        });

    }

    async initializeCollection() {
        try {
            console.log('Initializing collection...');
            // const collection = await this.client.createCollection({
            //     name: this.collectionName,
            //     metadata: { description: 'Local documents for context retrieval' }
            // });
            const collection = await this.client.createCollection({
                name: this.collectionName,
                embeddingFunction: this.embedder
            });
            console.log("kkkkkkkkkkkkk")
            return collection;
        } catch (error) {
            console.error('Error initializing collection:', error);
            throw error;
        }
    }
    async addDocuments(documents) {
        try {
            const collection = await this.client.getOrCreateCollection({
                name: this.collectionName,
                embeddingFunction: this.embedder
            });

            const splitter = new RecursiveCharacterTextSplitter({
                chunkSize: 1000,
                chunkOverlap: 200
            });

            const splitDocs = await splitter.createDocuments(documents);
            console.log('Split documents:', splitDocs);

            const ids = splitDocs.map((_, index) => `doc_${Date.now()}_${index}`);
            const docs = splitDocs.map(doc => doc.pageContent);
            const metadatas = splitDocs.map(() => ({ source: 'local', timestamp: new Date().toISOString() }));
            console.log(ids)
            const result = await collection.add({
                ids: ids,
                documents: docs,
                metadatas: metadatas
            });
            console.log("result", result)
            return { success: true, count: docs.length };
        } catch (error) {
            console.error('Error adding documents:', error);
            throw error;
        }
    }
    async addSingleDocuments(documents, metadata = {
        source: 'local',
        timestamp: new Date().toISOString(),
        type: 'single_document'
    }, sctn_lst_id) {
        try {
            const collection = await this.client.getOrCreateCollection({
                name: this.collectionName,
                embeddingFunction: this.embedder
            });

            // Generate a single ID for the document
            const id = `doc_${Date.now()}`;

            // If documents is an array, take the first item or use as is
            const doc = Array.isArray(documents) ? documents[0] : documents;

            // Create metadata for the document
            // const metadata = { 
            //     source: 'local', 
            //     timestamp: new Date().toISOString(), 
            //     type: 'single_document'
            // };

            const result = await collection.add({
                ids: [sctn_lst_id],         // IDs must be an array
                documents: [doc],  // Documents must be an array
                metadatas: [metadata] // Metadata must be an array
            });

            console.log("Document added with ID:", id);
            return {
                success: true,
                documentId: id,
                metadata: metadata
            };
        } catch (error) {
            console.error('Error adding document:', error);
            throw error;
        }
    }

    // async addDocuments(documents) {
    //     console.log('Adding documents to collection:', this.collectionName);
    //     try {
    //         const collection = await this.client.getOrCreateCollection({
    //             name: this.collectionName,
    //             embeddingFunction: {
    //                 generate: async (texts) => {
    //                     // Return a simple embedding for each text (384 dimensions)
    //                     return texts.map(() => new Array(384).fill(0.1));
    //                 }
    //             }
    //         });
    //         console.log('Collection retrieved:', collection);

    //         const ids = documents.map((_, index) => `doc_${index}`);
    //         const metadatas = documents.map(() => ({ source: 'local' }));
    //         await collection.add({
    //             ids: ids,
    //             documents: documents,
    //             metadatas: metadatas
    //         });

    //         return { success: true, collection: collection };
    //     } catch (error) {
    //         console.error('Error adding documents:', error);
    //         throw error;
    //     }
    // }
    // async addDocuments(documents) {
    //     try {
    //         const collection = await this.client.getOrCreateCollection({
    //             name: this.collectionName,
    //             embeddingFunction: {
    //                 generate: async (texts) => {
    //                     // Return a simple embedding for each text (384 dimensions)
    //                     return texts.map(() => new Array(384).fill(0.1));
    //                 }
    //             }
    //         });

    //         const splitter = new RecursiveCharacterTextSplitter({
    //             chunkSize: 1000,
    //             chunkOverlap: 200
    //         });

    //         const splitDocs = await splitter.createDocuments(documents);
    //         console.log('Split documents:', splitDocs);

    //         const ids = splitDocs.map((_, index) => `doc_${index}`);
    //         const docs = splitDocs.map(doc => doc.pageContent);
    //         const metadatas = splitDocs.map(doc => ({ source: `chunk_${doc.metadata.source || 'unknown'}` }));

    //         await collection.add({
    //             ids: ids,
    //             documents: docs,
    //             metadatas: metadatas
    //         });

    //         return { success: true, collection: collection };
    //     } catch (error) {
    //         console.error('Error adding documents:', error);
    //         throw error;
    //     }
    // }

    // async queryDocuments(query, n_results = 5) {
    //     console.log('Querying collection:', this.collectionName, query);
    //     try {
    //         const collection = await this.client.getCollection({
    //             name: this.collectionName,
    //             embeddingFunction: {
    //                 generate: async (texts) => {
    //                     // Return a simple embedding for the query (384 dimensions)
    //                     return texts.map(() => new Array(384).fill(0.1));
    //                 }
    //             }
    //         });

    //         const results = await collection.query({
    //             nResults: n_results,
    //             queryTexts: [query]
    //         });

    //         return {
    //             success: true,
    //             results: results
    //         };
    //     } catch (error) {
    //         console.error('Error querying documents:', error);
    //         throw error;
    //     }
    // }
    async queryDocuments(query, n_results = 1) {
        try {
            const collection = await this.client.getCollection({
                name: this.collectionName,
                embeddingFunction: this.embedder
            });

            // Query the collection
            const results = await collection.query({
                queryTexts: [query],
                nResults: n_results,
                include: ["documents", "metadatas", "distances"]
            });

            // Format the results
            const formattedResults = results.documents[0].map((doc, index) => ({
                document: doc,
                metadata: results.metadatas[0][index],
                similarity: 1 - results.distances[0][index] // Convert distance to similarity score
            }));

            return {
                success: true,
                results: formattedResults
            };
        } catch (error) {
            console.error('Error querying documents:', error);
            throw error;
        }
    }
    async updateDocument(documentId, newText, metadata = {
        source: 'local',
        timestamp: new Date().toISOString(),
        updated: true,
        type: 'single_document'
    }) {
        try {
            const collection = await this.client.getCollection({
                name: this.collectionName,
                embeddingFunction: this.embedder
            });

            // Update the document
            await collection.update({
                ids: [documentId],
                documents: [newText],
                metadatas: [metadata]
            });

            return {
                success: true,
                message: `Document ${documentId} updated successfully`
            };
        } catch (error) {
            console.error('Error updating document:', error);
            throw error;
        }
    }
    async listCollections() {
        try {
            const collections = await this.client.listCollections();
            return {
                success: true,
                collections: collections
            };
        } catch (error) {
            console.error('Error listing collections:', error);
            throw error;
        }
    }
}

exports.inilizeClass = function (req_prms) {
    const vectorDB = new VectorDBUtils(req_prms);
    vectorDB.initdb(req_prms)
    return vectorDB;
}

 


