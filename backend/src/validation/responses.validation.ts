/**
 * @openapi
 * components:
 *   responses:
 *     NotFound:
 *       description: The requested resource was not found
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ApiError'
 *           example:
 *             message: "Resource not found"
 *             code: "NOT_FOUND"
 *             details: "The requested resource does not exist"
 * 
 *     BadRequest:
 *       description: The request was invalid or malformed
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ApiError'
 *           example:
 *             message: "Invalid request data"
 *             code: "BAD_REQUEST"
 *             details: "The provided data does not match the expected format"
 * 
 *     InternalServerError:
 *       description: An unexpected error occurred on the server
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ApiError'
 *           example:
 *             message: "Internal server error"
 *             code: "INTERNAL_SERVER_ERROR"
 *             details: "An unexpected error occurred while processing your request"
 * 
 *   schemas:
 *     ApiError:
 *       type: object
 *       properties:
 *         message:
 *           type: string
 *           description: A human-readable error message
 *         code:
 *           type: string
 *           description: An error code that can be used for programmatic handling
 *         details:
 *           type: string
 *           description: Additional details about the error
 *       required:
 *         - message
 *         - code
 */ 