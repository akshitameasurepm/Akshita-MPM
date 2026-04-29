using System;
using System.Collections.Generic;
using System.Text;

namespace patientservice.Application.DTOs
{
    public class Result<T>
    {
        public bool IsSuccess { get; }
        public T? Data { get; }
        public string? ErrorMessage { get; }
        public int? ErrorCode { get; }

        private Result(T data)
        {
            IsSuccess = true;
            Data = data;
        }

        private Result(string errorMessage, int errorCode)
        {
            IsSuccess = false;
            ErrorMessage = errorMessage;
            ErrorCode = errorCode;
        }

        public static Result<T> Success(T data) => new(data);
        public static Result<T> Failure(string message, int errorCode = 400) => new(message, errorCode);
    }
}
