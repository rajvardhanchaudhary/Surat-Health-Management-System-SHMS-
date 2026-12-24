using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace SuratHealthManagementSystem.Entities
{
    [Table("OPDRosters")]
    public class OPDRoster
    {
        [Key]
        public int Id { get; set; }

        [Required]
        public DateTime RosterDate { get; set; }

        [Required]
        public int DoctorId { get; set; }

        [ForeignKey("DoctorId")]
        public User? Doctor { get; set; } // Assuming User entity is doctor

        [Required]
        public int RoomNumber { get; set; }

        public string? RoomDescription { get; set; }
    }
}
