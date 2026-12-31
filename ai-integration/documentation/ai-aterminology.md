# AI key terminology 

1. Conversational AI tools 
2. Co-pilots and coding assistants 
3. Large language models (LLM)
4. Model Context Protocol (MCP)
5. Retrieval-augmented generation (RAG)
6. Command Line Interface (CLI)
7. Custom Agents


## Conversational AI tools 
Conversational AI tools are all about a set of AI-related web, desktop, or mobile applications integrated internally with large language models. These applications are going to allow us to chat with whatever problem statement we have, and then it is going to provide you with the one single response for the same. 

Example : ChatGPT, Gemini, Claude, Perplexity, etc. 

## How will a conversational AI tool work internally? 

USER -> PROMPT -> Chatgpt UI -> Http Request -> Authentication -> Prompt as Requestbody -> LLM (Large language model ) -> Tokens (Tokenization) --> Compare the tokens derived from the prompt with the LLM content. -> Get the best suitable response based on the weightage of the tokens. -> Display the output response to the user. 

{
    "model" : "gpt 5.4",
    "prompt" :"your prompt",
    "stream" : false
}

## Large language model  (LLM)

LLM is an AI model that is going to use a set of frameworks to get trained with structured and unstructured content from the internet. 

1. Data sources can be integrated into the AI frameworks by using RAG. ( Internet, web pages, books, documents, databases, files, etc. )

2. Data Processing => Cleaning the data by removing the duplicate information and Removing the junk data as well. 

3. Tokenization (Convert each and every piece of data into tokens or small words, and assign some unique ID for each and every token. )

4. Model design => Adding weightage to each and every token. Based on this weightage only, at a later point in time, it is going to retrieve all the information from the large language model to generate the response. 

5. Fine-tuning => Aligning the data based on the nature of information within the LLM so that, in the future, whenever we want to generate the response about a particular topic or particular area, it will be easy for us to retrieve the information. 

6. It will be stored in the backend servers. We call them vector databases. 

## MCP  (Model Context Protocol )
MCP is a standard communication protocol that allows AI models to connect with external tools. 

## Copilots and coding assistants 

Copilot is an AI-powered coding agent available as an extension in the IDE. 

Coding assistants are AI-powered IDEs. 

## What are all the different features of Copilots? 

### Inline suggestions. (ghost text and next edit suggestions)
 Every time you are going to write a comment, Copilot is going to automatically generate the code immediately within the same window in the hidden mode. It is also going to provide you with suggestions to complete the next line of code. Whenever you are writing one line of code, it is automatically generating another code. 
    
### Copilot chat and inline chat 

### Codebase semantic index 

### Session sync feature 

### Multimodel support 

### It will support custom agent creation to complete repetitive tasks without sending multiple prompts. And also, it is going to allow us to integrate with an MCP server to connect with external tools as well. 

## Agent : Agent is a simple document with a set of instructions /prompts to complete repetitive tasks. 