using Microsoft.AspNetCore.Mvc.Testing;
using System;
using System.Net;
using System.Net.Http;
using System.Net.Http.Json;
using System.Threading.Tasks;
using SuratHealthManagementSystem.DTOs.Appointment;
using Xunit;

namespace SuratHealthManagementSystem.Tests.Integration
{
    public class AppointmentAssignmentControllerTests : IClassFixture<WebApplicationFactory<Program>>
    {
        private readonly HttpClient _client;

        public AppointmentAssignmentControllerTests(WebApplicationFactory<Program> factory)
        {
            _client = factory.CreateClient();
        }

        [Fact]
        public async Task AssignDoctorAndRoom_ReturnsOk_WhenValidRequest()
        {
            var request = new AssignDoctorRoomRequestDto
            {
                PatientId = Guid.Parse("11111111-1111-1111-1111-111111111111"),
                DoctorId = Guid.Parse("22222222-2222-2222-2222-222222222222"),
                ExaminationRoomId = Guid.Parse("33333333-3333-3333-3333-333333333333"),
                AppointmentDate = DateTime.UtcNow.Date
            };

            var response = await _client.PostAsJsonAsync("/api/appointments/assign", request);

            Assert.Equal(HttpStatusCode.OK, response.StatusCode);
            var content = await response.Content.ReadFromJsonAsync<AssignDoctorRoomResponseDto>();
            Assert.NotNull(content);
            Assert.True(content!.Success);
        }

        [Fact]
        public async Task AssignDoctorAndRoom_ReturnsBadRequest_WhenRequestIsNull()
        {
            var response = await _client.PostAsync("/api/appointments/assign", null);

            Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
        }

        [Fact]
        public async Task AssignDoctorAndRoom_ReturnsConflict_WhenDoctorNotAvailable()
        {
            var request = new AssignDoctorRoomRequestDto
            {
                PatientId = Guid.Parse("11111111-1111-1111-1111-111111111111"),
                DoctorId = Guid.Parse("99999999-9999-9999-9999-999999999999"), // Assume invalid doctor
                ExaminationRoomId = Guid.Parse("33333333-3333-3333-3333-333333333333"),
                AppointmentDate = DateTime.UtcNow.Date
            };

            var response = await _client.PostAsJsonAsync("/api/appointments/assign", request);

            Assert.Equal(HttpStatusCode.Conflict, response.StatusCode);
        }

        [Fact]
        public async Task AssignDoctorAndRoom_ReturnsConflict_WhenRoomNotAvailable()
        {
            var request = new AssignDoctorRoomRequestDto
            {
                PatientId = Guid.Parse("11111111-1111-1111-1111-111111111111"),
                DoctorId = Guid.Parse("22222222-2222-2222-2222-222222222222"),
                ExaminationRoomId = Guid.Parse("88888888-8888-8888-8888-888888888888"), // Assume room unavailable
                AppointmentDate = DateTime.UtcNow.Date
            };

            var response = await _client.PostAsJsonAsync("/api/appointments/assign", request);

            Assert.Equal(HttpStatusCode.Conflict, response.StatusCode);
        }

        [Fact]
        public async Task AssignDoctorAndRoom_ReturnsBadRequest_WhenInvalidGuids()
        {
            var request = new
            {
                PatientId = "invalid-guid",
                DoctorId = "invalid-guid",
                ExaminationRoomId = "invalid-guid",
                AppointmentDate = DateTime.UtcNow.Date
            };

            var response = await _client.PostAsJsonAsync("/api/appointments/assign", request);

            Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
        }
    }
}
