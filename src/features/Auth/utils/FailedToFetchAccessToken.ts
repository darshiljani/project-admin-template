export class FailedToFetchAccessTokenError extends Error {
  constructor(statusCode: number) {
    super(
      `Something went wrong with the Auth Token API! Status code was ${statusCode}.`
    )
    this.name = 'FailedToFetchAccessTokenError'
  }
}