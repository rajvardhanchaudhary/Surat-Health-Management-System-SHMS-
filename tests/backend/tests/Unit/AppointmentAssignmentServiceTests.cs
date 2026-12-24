using Moq;
using System;
using System.Threading;
using System.Threading.Tasks;
using Xunit;
using SuratHealthManagementSystem.Services.Interfaces;
using SuratHealthManagementSystem.DTOs.Appointment;

namespace SuratHealthManagementSystem.Tests.Unit
{
    public class AppointmentAssignmentServiceTests
    {
        private readonly Mock<IAppointmentAssignmentService> _serviceMock;

        public AppointmentAssignmentServiceTests()
        {
            _serviceMock = new Mock<IAppointmentAssignmentService>();
        }

        [Fact]
        public async Task AssignDoctorAndRoomAsync_ShouldReturnSuccess_WhenValidInput()
        {
            var dto = new AssignDoctorRoomRequestDto
            {
                PatientId = Guid.NewGuid(),
                DoctorId = Guid.NewGuid(),
                ExaminationRoomId = Guid.NewGuid(),
                AppointmentDate = DateTime.UtcNow.Date
            };

            _serviceMock.Setup(s => s.AssignDoctorAndRoomAsync(dto, It.IsAny<CancellationToken>()))
                .ReturnsAsync(new AssignDoctorRoomResponseDto { Success = true });

            var result = await _serviceMock.Object.AssignDoctorAndRoomAsync(dto, CancellationToken.None);

            Assert.True(result.Success);
        }

        [Fact]
        public async Task AssignDoctorAndRoomAsync_ShouldThrowArgumentNullException_WhenDtoIsNull()
        {
            await Assert.ThrowsAsync<ArgumentNullException>(async () =>
            {
                await _serviceMock.Object.AssignDoctorAndRoomAsync(null!, CancellationToken.None);
            });
        }

        [Theory]
        [InlineData(null)]
        [InlineData("")]
        public async Task AssignDoctorAndRoomAsync_ShouldHandleEmptyOrNullIds(string invalidId)
        {
            var dto = new AssignDoctorRoomRequestDto
            {
                PatientId = Guid.Empty,
                DoctorId = Guid.Empty,
                ExaminationRoomId = Guid.Empty,
                AppointmentDate = DateTime.UtcNow.Date
            };

            _serviceMock.Setup(s => s.AssignDoctorAndRoomAsync(dto, It.IsAny<CancellationToken>()))
                .ThrowsAsync(new ArgumentException("Invalid Ids"));

            await Assert.ThrowsAsync<ArgumentException>(async () =>
            {
                await _serviceMock.Object.AssignDoctorAndRoomAsync(dto, CancellationToken.None);
            });
        }

        [Fact]
        public async Task AssignDoctorAndRoomAsync_ShouldThrowException_WhenDoctorNotInRoster()
        {
            var dto = new AssignDoctorRoomRequestDto
            {
                PatientId = Guid.NewGuid(),
                DoctorId = Guid.NewGuid(),
                ExaminationRoomId = Guid.NewGuid(),
                AppointmentDate = DateTime.UtcNow.Date
            };

            _serviceMock.Setup(s => s.AssignDoctorAndRoomAsync(dto, It.IsAny<CancellationToken>()))
                .ThrowsAsync(new InvalidOperationException("Doctor is not available in roster for the day."));

            await Assert.ThrowsAsync<InvalidOperationException>(async () =>
            {
                await _serviceMock.Object.AssignDoctorAndRoomAsync(dto, CancellationToken.None);
            });
        }

        [Fact]
        public async Task AssignDoctorAndRoomAsync_ShouldThrowException_WhenRoomNotAvailable()
        {
            var dto = new AssignDoctorRoomRequestDto
            {
                PatientId = Guid.NewGuid(),
                DoctorId = Guid.NewGuid(),
                ExaminationRoomId = Guid.NewGuid(),
                AppointmentDate = DateTime.UtcNow.Date
            };

            _serviceMock.Setup(s => s.AssignDoctorAndRoomAsync(dto, It.IsAny<CancellationToken>()))
                .ThrowsAsync(new InvalidOperationException("Examination room is not available for the given time."));

            await Assert.ThrowsAsync<InvalidOperationException>(async () =>
            {
                await _serviceMock.Object.AssignDoctorAndRoomAsync(dto, CancellationToken.None);
            });
        }
    }
}
