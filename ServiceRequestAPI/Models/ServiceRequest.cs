
using System;
using System.ComponentModel.DataAnnotations;

namespace ServiceRequestAPI.Models
{
    public class ServiceRequest
    {
        public int Id { get; set; }

        [Required]
        [StringLength(100)]
        public string Title { get; set; } = "";

        [Required]
        [StringLength(2000)]
        public string Description { get; set; } = "";

        [Required]
        public string Category { get; set; } = "";

        public string? AssetTag { get; set; }

        [Required]
        public string Impact { get; set; } = "";

        [Required]
        public string Urgency { get; set; } = "";

        public string Priority { get; set; } = "";

        public DateTime? TargetDate { get; set; }

        public string Status { get; set; } = "Submitted";

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}

