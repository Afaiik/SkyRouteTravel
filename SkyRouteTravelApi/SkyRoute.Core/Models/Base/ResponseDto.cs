using System.Runtime.Serialization;

namespace SkyRoute.Core.Models.Base;

/// <summary>
/// Creates a response object
/// </summary>
/// <typeparam name="T"></typeparam>
[DataContract]
public class ResponseDto
{
    /// <summary>
    /// Error message if an error occurrs
    /// </summary>
    [DataMember(Name = "errorMessage")]
    public string ErrorMessage { get; set; } = default!;
}

/// <summary>
/// Creates a generic response object
/// </summary>
/// <typeparam name="T"></typeparam>
public class ResponseDto<T> : ResponseDto
{
    /// <summary>
    /// Data requested by client
    /// </summary>
    [DataMember(Name = "data")]
    public T Data { get; set; } = default!;

    /// <summary>
    /// Creates a successful response
    /// </summary>
    /// <param name="data"></param>
    /// <returns></returns>
    public static ResponseDto<T> CreateResponse(T data)
    {
        return new ResponseDto<T>
        {
            Data = data
        };
    }

    /// <summary>
    /// Creates an error response
    /// </summary>
    /// <param name="ex">This is an awesome description</param>
    /// <returns>Returns magic</returns>
    public static ResponseDto CreateErrorResponse(Exception ex)
    {
        return new ResponseDto
        {
            ErrorMessage = ex.Message
        };
    }

}
